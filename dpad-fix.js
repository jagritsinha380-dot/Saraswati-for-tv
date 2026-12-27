/**
 * Saraswati TV — Universal Spatial D-Pad Navigation Engine (TV-Safe v3)
 * Handles Arrow keys, Fire TV / Android TV keyCodes (19/20/21/22/23/13),
 * Back/Escape, automatic focus ring, and safe scrollIntoView inside active screen.
 */
(function () {
  if (window.__STV_DPAD_V3__) return;
  window.__STV_DPAD_V3__ = true;

  var STYLE_ID = "stv-dpad-v3-style";
  var FOCUSABLE = [
    "button",
    "a[href]",
    "input:not([type='hidden'])",
    "select",
    "textarea",
    "[role='button']",
    "[data-nav]"
  ].join(",");

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = [
      ".stv-focused {",
      "  outline: 3px solid #ffffff !important;",
      "  outline-offset: 2px !important;",
      "  box-shadow: 0 0 0 5px rgba(56, 189, 248, 0.95), 0 0 20px rgba(250, 204, 21, 0.65) !important;",
      "  z-index: 60 !important;",
      "  position: relative !important;",
      "}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function isVisible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.disabled || el.getAttribute("aria-hidden") === "true") return false;
    // Ignore elements inside hidden screens/modals
    var screen = el.closest(".screen, .modal-overlay");
    if (screen && !screen.classList.contains("active")) return false;
    var st = window.getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
    var r = el.getBoundingClientRect();
    return r.width > 8 && r.height > 8;
  }

  function activeScope() {
    var modal = document.querySelector(".modal-overlay.active");
    if (modal) return modal;
    var scr = document.querySelector(".screen.active");
    return scr || document.body;
  }

  function getItems() {
    var scope = activeScope();
    var raw = scope.querySelectorAll(FOCUSABLE);
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var el = raw[i];
      if (isVisible(el)) {
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
        out.push(el);
      }
    }
    return out;
  }

  var current = null;

  function focusEl(el) {
    if (!el || !isVisible(el)) return;
    if (current && current !== el) current.classList.remove("stv-focused");
    current = el;
    el.classList.add("stv-focused");
    try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (_) {} }
    try { el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" }); } catch (e) {}
  }

  function findNext(from, dir) {
    var items = getItems();
    if (!items.length) return null;
    if (!from || !isVisible(from) || items.indexOf(from) === -1) return items[0];

    var c = from.getBoundingClientRect();
    var cx = c.left + c.width / 2;
    var cy = c.top + c.height / 2;
    var best = null;
    var bestScore = Infinity;

    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      if (el === from) continue;
      var r = el.getBoundingClientRect();
      var ex = r.left + r.width / 2;
      var ey = r.top + r.height / 2;
      var dx = ex - cx;
      var dy = ey - cy;
      var ok = false;
      var score = Infinity;

      if (dir === "down" && r.top >= c.bottom - 12 && dy > 6) {
        var ovX = Math.max(0, Math.min(c.right, r.right) - Math.max(c.left, r.left));
        ok = true;
        score = Math.max(0, r.top - c.bottom) + dy * 0.45 + (ovX > 0 ? 0 : Math.abs(dx) * 0.9);
      } else if (dir === "up" && r.bottom <= c.top + 12 && dy < -6) {
        var ovXU = Math.max(0, Math.min(c.right, r.right) - Math.max(c.left, r.left));
        ok = true;
        score = Math.max(0, c.top - r.bottom) + Math.abs(dy) * 0.45 + (ovXU > 0 ? 0 : Math.abs(dx) * 0.9);
      } else if (dir === "right" && r.left >= c.right - 12 && dx > 6 && Math.abs(dy) < Math.max(c.height, r.height) * 1.15) {
        ok = true;
        score = Math.max(0, r.left - c.right) + Math.abs(dy) * 1.8;
      } else if (dir === "left" && r.right <= c.left + 12 && dx < -6 && Math.abs(dy) < Math.max(c.height, r.height) * 1.15) {
        ok = true;
        score = Math.max(0, c.left - r.right) + Math.abs(dy) * 1.8;
      }

      if (ok && score < bestScore) {
        bestScore = score;
        best = el;
      }
    }
    return best;
  }

  function getDir(e) {
    var k = e.key || "";
    var c = e.keyCode || e.which || 0;
    if (k === "ArrowDown" || k === "Down" || c === 40 || c === 20) return "down";
    if (k === "ArrowUp" || k === "Up" || c === 38 || c === 19) return "up";
    if (k === "ArrowRight" || k === "Right" || c === 39 || c === 22) return "right";
    if (k === "ArrowLeft" || k === "Left" || c === 37 || c === 21) return "left";
    return null;
  }

  function isOk(e) {
    var k = e.key || "";
    var c = e.keyCode || e.which || 0;
    return k === "Enter" || k === " " || k === "Select" || k === "Accept" || c === 13 || c === 23 || c === 32 || c === 66;
  }

  function isBack(e) {
    var k = e.key || "";
    var c = e.keyCode || e.which || 0;
    return k === "Escape" || k === "Backspace" || k === "GoBack" || k === "BrowserBack" || c === 27 || c === 4 || c === 461 || c === 10009;
  }

  document.addEventListener("keydown", function (e) {
    var active = document.activeElement;
    var tag = active && active.tagName ? active.tagName.toUpperCase() : "";
    var isInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    // Allow splash skip immediately
    if (typeof window.stvHandleSplashKey === "function" && window.stvHandleSplashKey(e)) {
      return;
    }

    if (isBack(e) && !isInput) {
      if (typeof window.stvHandleBack === "function" && window.stvHandleBack()) {
        e.preventDefault();
        e.stopPropagation();
      }
      return;
    }

    var dir = getDir(e);
    if (dir) {
      if (isInput && (dir === "left" || dir === "right")) return;
      var next = findNext(current || active, dir);
      if (next) {
        e.preventDefault();
        e.stopPropagation();
        focusEl(next);
      }
      return;
    }

    if (isOk(e)) {
      if (isInput && (e.key === " " || e.keyCode === 32)) return;
      var t = current && isVisible(current) ? current : active;
      if (t && t !== document.body && t !== document.documentElement) {
        e.preventDefault();
        e.stopPropagation();
        t.click();
      }
    }
  }, true);

  document.addEventListener("focusin", function (e) {
    if (isVisible(e.target)) focusEl(e.target);
  });

  window.stvFocus = function (el) {
    injectStyle();
    if (el && isVisible(el)) {
      focusEl(el);
      return;
    }
    var items = getItems();
    if (items.length) focusEl(items[0]);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectStyle);
  } else {
    injectStyle();
  }
})();
