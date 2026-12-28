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
          } catch (e) {
            try { Object.defineProperty(window, name, { value: memory(), configurable: true }); } catch (e2) {}
          }
        });
      })();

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
          } catch (e) { /* Still offer a manual reload without storage. */ }
          showProblem();
        }
        window.addEventListener("error", onError, true);
        window.addEventListener("load", function () {
          window.removeEventListener("error", onError, true);
          if (!scriptFailed) {
            try { sessionStorage.removeItem(key); } catch (e) { /* Storage is optional. */ }
          }
        }, { once: true });
      })();

      try {
        var textSize = localStorage.getItem("bt-text-size");
        if (textSize === "large" || textSize === "xlarge") document.documentElement.dataset.textSize = textSize;
        if (localStorage.getItem("bt-motion") === "reduce") document.documentElement.dataset.motion = "reduce";
        var saved = JSON.parse(localStorage.getItem("ban-toan") || "null");
        var mode = localStorage.getItem("bt-theme");
        var hour = new Date().getHours();
        var night = mode === "night" || (mode === "auto" && (hour >= 21 || hour < 5));
        if (mode !== "day" && mode !== "night" && mode !== "auto") night = saved && saved.theme === "night";
        document.documentElement.dataset.theme = night ? "night" : "paper";
        if ((saved && saved.lang === "en") || location.pathname === "/en" || location.pathname.indexOf("/en/") === 0) document.documentElement.lang = "en";
        if (location.pathname === "/" || location.pathname === "") {
          var room = JSON.parse(localStorage.getItem("ban-toan-room") || "null");
          if (!room || room.lamp !== false) document.documentElement.dataset.lamp = "on";
        }
      } catch (e) {}
