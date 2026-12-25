import { createReadStream, existsSync, readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import hosting from "./vercel.json" with { type: "json" };
import { defineConfig, type Plugin } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import { payApi } from "./server/pay/vitePlugin.ts";
import { boardLean } from "./server/boardLean.ts";
import { optionalAssets } from "./scripts/build/offlineAssets.ts";
import { vendorData } from "./scripts/vendorData.ts";
import { offlineShell } from "./scripts/build/offlineShell.ts";
import { renderSeoHead, resolveSeoSiteUrl, SITE_DESCRIPTION, SITE_TITLE } from "./scripts/seo-meta.ts";

function seoBase(): Plugin {
  const siteUrl = resolveSeoSiteUrl();
  return {
    name: "seo-base",
    transformIndexHtml(html) {
      const head = renderSeoHead({
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        path: "/",
        siteUrl,
      });
      return html.replace(
        /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
        `<!-- SEO_HEAD_START -->\n    ${head}\n    <!-- SEO_HEAD_END -->`,
      );
    },
  };
}

let onDemandFiles = new Set<string>();

export default defineConfig({
  // Only expose the public pair supplied by the Vercel integration.
  define: {
    "import.meta.env.NEXT_PUBLIC_SUPABASE_URL": JSON.stringify(process.env.NEXT_PUBLIC_SUPABASE_URL || ""),
    "import.meta.env.NEXT_PUBLIC_SUPABASE_KEY": JSON.stringify(
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
    ),
  },
  plugins: [
    {
      name: "local-tutor-weights",
      generateBundle() {
        for (const lang of ["eng","vie"]) this.emitFile({type:"asset",fileName:"bt-ocr/"+lang+".traineddata.gz",source:readFileSync("node_modules/@tesseract.js-data/"+lang+"/4.0.0_best_int/"+lang+".traineddata.gz")});
      },
      configureServer(server) {
        for (const lang of ["eng","vie"]) server.middlewares.use("/bt-ocr/"+lang+".traineddata.gz", (_req,res) => {
          createReadStream("node_modules/@tesseract.js-data/"+lang+"/4.0.0_best_int/"+lang+".traineddata.gz").on("error",()=>res.destroy()).pipe(res);
        });
        const path = new URL("../bt-qwen.gguf", import.meta.url);
        server.middlewares.use("/bt-local.gguf", (req,res) => {
          if (!existsSync(path) || req.method !== "GET") { res.writeHead(404).end(); return; }
          res.setHeader("Content-Type","application/octet-stream");
          createReadStream(path).on("error", () => res.destroy()).pipe(res);
        });
      }
    },
    vendorData(),
    offlineShell(),
    {
      name: "offline-assets",
      apply: "build",
      generateBundle(_, bundle) {
        onDemandFiles = optionalAssets(Object.values(bundle).filter((file) => file.type === "chunk"));
      },
    },
    seoBase(),
    react(),
    payApi(),
    boardLean(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      includeAssets: ["favicon.svg", "favicon.ico", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"],
      manifest: {
        name: "Bàn Toán",
        short_name: "Bàn Toán",
        description: "Không học thuộc công thức toán học, hãy hiểu nó. Toán lớp 1–12: kéo hình, làm bài, xem lời giải từng bước.",
        lang: "vi",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#e7e0d2",
        theme_color: "#0e6b5e",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,webmanifest,woff2}"],
        globIgnores: ["**/404.html", "**/tesseract-core-*.js", "**/elk-worker.min-*.js"],
        // Use the actual dependency graph. A generated name such as es-*.js can be pdf-lib.
        manifestTransforms: [async (entries) => ({
          manifest: entries.filter(({ url }) => !onDemandFiles.has(url)),
        })],
        navigateFallback: "offline.html",
        navigateFallbackDenylist: [/^\/api(?:[/?]|$)/],
        runtimeCaching: [
          {
            urlPattern: /\/assets\/Sans-(?:Regular|Bold|Italic)-[\w-]+\.ttf$/,
            handler: "CacheFirst",
            options: {
              cacheName: "pdf-fonts",
              expiration: { maxEntries: 9, maxAgeSeconds: 60 * 60 * 24 * 60 },
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            urlPattern: /\/assets\/.*\.js$/i,
            handler: "CacheFirst",
            options: {
              cacheName: "on-demand-js",
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /\/assets\/KaTeX_.*\.(?:woff2|woff|ttf)$/i,
            handler: "CacheFirst",
            options: {
              cacheName: "katex-fonts",
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  server: { host: "127.0.0.1", port: 43123, strictPort: true },
  preview: {
    host: "127.0.0.1", port: 43991, strictPort: true,
    headers: Object.fromEntries(hosting.headers[0]!.headers.map(({ key, value }) => [key, value])),
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "pdf-tables", test: /bt-data-fonts:/, priority: 20 },
            { name: "mermaid-grammars", test: /bt-data-grammars:/, priority: 20 },
            // Keep the nested Mermaid KaTeX dependency out of the offline math bundle.
            { name: "mermaid-katex", test: /mermaid[\\/]node_modules[\\/]katex[\\/]/, priority: 10 },
            { name: "katex", test: /node_modules[/]katex[/]/ },
          ],
        },
      },
    },
  },
});


