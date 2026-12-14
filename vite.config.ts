import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import { payApi } from "./server/pay/vitePlugin.ts";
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

export default defineConfig({
  // Only expose the public pair supplied by the Vercel integration.
  define: {
    "import.meta.env.NEXT_PUBLIC_SUPABASE_URL": JSON.stringify(process.env.NEXT_PUBLIC_SUPABASE_URL || ""),
    "import.meta.env.NEXT_PUBLIC_SUPABASE_KEY": JSON.stringify(
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
    ),
  },
  plugins: [
    seoBase(),
    react(),
    payApi(),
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
        // Precache the app and the KaTeX woff2 fonts (formulas must look right offline), but not the
        // multi-megabyte libraries only used for chat diagrams (mermaid, elk, cytoscape) or PDF export.
        // Those are cached at runtime the first time a learner actually uses them.
        globIgnores: [
          "**/404.html",
          "**/KaTeX_*.{woff,ttf}",
          "**/elk-*.js",
          "**/pdf-*.js",
          "**/cytoscape*.js",
          "**/mermaid*.js",
          "**/*Diagram*.js",
          "**/*diagram*.js",
          "**/swimlanes-*.js",
          "**/cose-bilkent-*.js",
          "**/chunk-[A-Z0-9][A-Z0-9][A-Z0-9][A-Z0-9][A-Z0-9][A-Z0-9][A-Z0-9][A-Z0-9]-*.js",
        ],
        navigateFallback: "index.html",
        navigateFallbackDenylist: [/^\/api\//, /^\/en(?:\/|$|\?)/],
        runtimeCaching: [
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
  preview: { host: "127.0.0.1", port: 43991, strictPort: true },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: "katex", test: /node_modules[\\/]katex[\\/]/ }],
        },
      },
    },
  },
});
