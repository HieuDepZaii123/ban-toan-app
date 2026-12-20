/* Chạy trước khi vẽ trang: dựng kho lưu thay thế khi trình duyệt chặn localStorage, rồi gắn giao diện,
   cỡ chữ và ngôn ngữ đã chọn lên <html>. Tách thành tệp riêng để CSP không cần cho phép script nội tuyến. */
// Safari trước 15.4 chưa có structuredClone; kho tiến độ chỉ chứa dữ liệu JSON nên bản thay này là đủ.
if (typeof structuredClone !== "function") {
  window.structuredClone = function (value) { return JSON.parse(JSON.stringify(value)); };
}
// Some browsers (private modes, school-managed profiles) throw on any storage access.
// Swap in an in-memory store first, so the app still runs; progress just is not kept.
(function () {
  function memory() {
    var data = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
      setItem: function (k, v) { data[k] = String(v); },
      removeItem: function (k) { delete data[k]; },
      clear: function () { data = {}; },
      key: function (i) { return Object.keys(data)[i] || null; },
      get length() { return Object.keys(data).length; },
    };
  }
  ["localStorage", "sessionStorage"].forEach(function (name) {
    try {
      var store = window[name];
      var probe = "__bt_probe__";
      store.setItem(probe, "1");
      store.removeItem(probe);
    } catch {
      try { Object.defineProperty(window, name, { value: memory(), configurable: true }); } catch {}
    }
  });
})();

try {
  var saved = JSON.parse(localStorage.getItem("ban-toan") || "null");
  var mode = localStorage.getItem("bt-theme");
  var hour = new Date().getHours();
  var dark = false;
  try { dark = window.matchMedia("(prefers-color-scheme: dark)").matches; } catch {}
  var night = mode === "night" || (mode === "auto" && (hour >= 21 || hour < 5)) || (mode === "system" && dark);
  if (mode !== "day" && mode !== "night" && mode !== "auto" && mode !== "system") night = (saved && saved.theme === "night") || dark;
  var root = document.documentElement;
  root.dataset.theme = night ? "night" : "paper";
  var font = localStorage.getItem("bt-font");
  root.dataset.font = font === "s" || font === "l" || font === "xl" ? font : "m";
  if (localStorage.getItem("bt-read") === "on") root.dataset.read = "on";
  if (localStorage.getItem("bt-contrast") === "on") root.dataset.contrast = "on";
  if (localStorage.getItem("bt-motion") === "less") root.dataset.motion = "less";
  // Lần mở đầu tiên luôn là tiếng Việt: phần lớn nội dung (Khoa học, nghiên cứu, đề thi) chỉ có tiếng Việt, nên mở bản tiếng Anh
  // theo ngôn ngữ trình duyệt làm giao diện lẫn hai thứ tiếng. Người cần tiếng Anh chuyển bằng nút ngôn ngữ.
  if (!saved && !localStorage.getItem("bt-lang-auto")) {
    var first = "vi";
    localStorage.setItem("bt-lang-auto", first);
    if (first === "en") document.documentElement.lang = "en";
  }
  if ((saved && saved.lang === "en") || location.pathname === "/en" || location.pathname.indexOf("/en/") === 0) document.documentElement.lang = "en";
  if (location.pathname === "/" || location.pathname === "") {
    var room = JSON.parse(localStorage.getItem("ban-toan-room") || "null");
    if (!room || room.lamp !== false) document.documentElement.dataset.lamp = "on";
  }
} catch {}

// The React error boundary cannot catch a failed entry script or the main stylesheet.
(function () {
  var key = "ban-toan-entry-retry";
  var scriptFailed = false;
  function showProblem() {
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", showProblem, { once: true });
      return;
    }
    if (document.getElementById("asset-notice")) return;
    var en = document.documentElement.lang === "en";
    var notice = document.createElement("div");
    notice.id = "asset-notice";
    notice.setAttribute("role", "alert");
    notice.style.cssText = "position:fixed;inset:auto 12px 12px;z-index:10000;margin:auto;max-width:32rem;padding:12px;background:#fff7df;color:#302510;border:1px solid #896d32;border-radius:8px";
    notice.textContent = en ? "Part of this page could not load. " : "Một phần của trang chưa tải được. ";
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = en ? "Reload" : "Tải lại";
    button.onclick = function () { location.reload(); };
    notice.appendChild(button);
    document.body.appendChild(notice);
  }
  function onError(event) {
    var tag = event.target;
    var url = tag.tagName === "SCRIPT" && tag.type === "module" ? tag.src
      : tag.tagName === "LINK" && tag.rel === "stylesheet" ? tag.href : "";
    if (!url || !url.startsWith(location.origin + "/assets/index-")) return;
    if (tag.tagName === "LINK") {
      // Retry only the stylesheet, preserving any work already entered on the page.
      if (tag.hasAttribute("data-retry")) return;
      var retry = tag.cloneNode(false);
      retry.setAttribute("data-retry", "1");
      retry.addEventListener("error", showProblem, { once: true });
      tag.replaceWith(retry);
      return;
    }
    scriptFailed = true;
    if (document.querySelector("meta[name=offline-shell]")) {
      document.documentElement.setAttribute("data-reader", "");
      window.dispatchEvent(new Event("bt-reader"));
      return;
    }
    try {
      // The in-memory fallback above is lost on reload, so it cannot prevent a loop.
      if (sessionStorage instanceof Storage && sessionStorage.getItem(key) !== location.pathname) {
        sessionStorage.setItem(key, location.pathname);
        location.reload();
        return;
      }
    } catch { /* Still offer a manual reload without storage. */ }
    showProblem();
  }
  window.addEventListener("error", onError, true);
  window.addEventListener("load", function () {
    window.removeEventListener("error", onError, true);
    if (!scriptFailed) {
      try { sessionStorage.removeItem(key); } catch { /* Storage is optional. */ }
    }
  }, { once: true });
})();
