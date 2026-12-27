/**
 * Saraswati TV — Universal Remote D-Pad & Focus Navigation Fix (v1.0)
 * Drop this file into your Saraswati-for-tv repo and include it right before </body>:
 *   <script src="dpad-fix.js"></script>
 *
 * Fixes:
 * - Down arrow not reaching the "Start Saraswati TV" button
 * - Missing focus ring / highlight on TV remote navigation
 * - Enter / OK / DPAD_CENTER not clicking the focused button
 * - Low-contrast text on yellow "Start Saraswati TV" button
 */
(function () {
  if (window.__SARASWATI_DPAD_FIX_LOADED__) return;
  window.__SARASWATI_DPAD_FIX_LOADED__ = true;

  var FOCUS_STYLE_ID = "saraswati-dpad-fix-style";
  var FOCUSABLE_SELECTOR = [
    "button",
    "a[href]",
    "input:not([type='hidden'])",
    "select",
    "textarea",
    "[role='button']",
    "[onclick]",
    "[data-nav]",
    ".btn",
    ".nav-btn",
    ".card",
    ".option-btn",
    ".board-btn",
    ".class-btn",
    ".stream-btn",
    ".start-btn"
  ].join(",");

  function injectStyles() {
    if (document.getElementById(FOCUS_STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = FOCUS_STYLE_ID;
    style.textContent = [
      ".stv-dpad-focused {",
      "  outline: 4px solid #ffffff !important;",
      "  outline-offset: 3px !important;",
      "  box-shadow: 0 0 0 6px rgba(56, 189, 248, 0.95), 0 0 22px rgba(56, 189, 248, 0.85) !important;",
      "  transform: scale(1.03) !important;",
      "  transition: transform 120ms ease, box-shadow 120ms ease, outline 120ms ease !important;",
      "  position: relative !important;",
      "  z-index: 9999 !important;",
      "}",
      ".stv-start-contrast {",
      "  color: #0b1220 !important;",
      "  font-weight: 800 !important;",
      "  text-shadow: none !important;",
      "  opacity: 1 !important;",
      "}",
      ".stv-start-contrast * {",
      "  color: #0b1220 !important;",
      "  opacity: 1 !important;",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function isVisible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.disabled || el.getAttribute("aria-hidden") === "true") return false;
    var style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || parseFloat(style.opacity) === 0) {
      return false;
    }
    var rect = el.getBoundingClientRect();
    return rect.width > 12 && rect.height > 12;
  }

  function looksLikeStartButton(el) {
    var txt = (el.textContent || "").trim().toLowerCase();
    return (
      txt.indexOf("start saraswati") !== -1 ||
      (txt.indexOf("start") !== -1 && txt.indexOf("tv") !== -1) ||
      el.id === "startBtn" ||
      el.id === "start-btn" ||
      el.classList.contains("start-btn")
    );
  }

  function enhanceElement(el) {
    if (!el || el.nodeType !== 1) return;
    if (!el.hasAttribute("tabindex")) {
      el.setAttribute("tabindex", "0");
    }
    if (el.tagName !== "BUTTON" && el.tagName !== "A" && el.tagName !== "INPUT" && el.tagName !== "SELECT" && el.tagName !== "TEXTAREA") {
      if (!el.hasAttribute("role")) {
        el.setAttribute("role", "button");
      }
    }
    if (looksLikeStartButton(el)) {
      el.classList.add("stv-start-contrast");
    }
  }

  function getFocusableElements() {
    var raw = document.querySelectorAll(FOCUSABLE_SELECTOR);
    var list = [];
    var seen = new Set();

    for (var i = 0; i < raw.length; i++) {
      var el = raw[i];
      if (!seen.has(el) && isVisible(el)) {
        seen.add(el);
        enhanceElement(el);
        list.push(el);
      }
    }

    // Extra safety: scan all elements for text matching "Start Saraswati TV"
    var all = document.querySelectorAll("button, div, a, span");
    for (var j = 0; j < all.length; j++) {
      var cand = all[j];
      if (!seen.has(cand) && isVisible(cand) && looksLikeStartButton(cand)) {
        // Avoid grabbing huge full-page wrapper divs
        var r = cand.getBoundingClientRect();
        if (r.height < 160 && cand.children.length <= 3) {
          seen.add(cand);
          enhanceElement(cand);
          list.push(cand);
        }
      }
    }

    return list;
  }

  var currentFocused = null;

  function setFocus(el) {
    if (!el) return;
    if (currentFocused && currentFocused !== el) {
      currentFocused.classList.remove("stv-dpad-focused");
    }
    currentFocused = el;
    el.classList.add("stv-dpad-focused");
    try {
      el.focus({ preventScroll: true });
    } catch (e) {
      try { el.focus(); } catch (_) {}
    }
    try {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    } catch (e) {}
  }

  function findNext(current, direction) {
    var items = getFocusableElements();
    if (!items.length) return null;
    if (!current || !isVisible(current)) return items[0];

    var c = current.getBoundingClientRect();
    var cx = c.left + c.width / 2;
    var cy = c.top + c.height / 2;

    var best = null;
    var bestScore = Infinity;

    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      if (el === current) continue;
      var r = el.getBoundingClientRect();
      var ex = r.left + r.width / 2;
      var ey = r.top + r.height / 2;
      var dx = ex - cx;
      var dy = ey - cy;

      var valid = false;
      var primary = 0;
      var secondary = 0;

      if (direction === "down") {
        // Allow wide full-width buttons directly underneath (like Start Saraswati TV)
        valid = r.top >= c.bottom - 12 && dy > 8;
        if (valid) {
          primary = Math.max(0, r.top - c.bottom) + dy * 0.5;
          // If horizontal spans overlap (full-width button below a grid), horizontal penalty = 0!
          var overlapX = Math.max(0, Math.min(c.right, r.right) - Math.max(c.left, r.left));
          secondary = overlapX > 0 ? 0 : Math.abs(dx) * 0.9;
        }
      } else if (direction === "up") {
        valid = r.bottom <= c.top + 12 && dy < -8;
        if (valid) {
          primary = Math.max(0, c.top - r.bottom) + Math.abs(dy) * 0.5;
          var overlapXUp = Math.max(0, Math.min(c.right, r.right) - Math.max(c.left, r.left));
          secondary = overlapXUp > 0 ? 0 : Math.abs(dx) * 0.9;
        }
      } else if (direction === "right") {
        valid = r.left >= c.right - 12 && dx > 8 && Math.abs(dy) < Math.max(c.height, r.height) * 1.1;
        if (valid) {
          primary = Math.max(0, r.left - c.right) + dx * 0.4;
          secondary = Math.abs(dy) * 1.6;
        }
      } else if (direction === "left") {
        valid = r.right <= c.left + 12 && dx < -8 && Math.abs(dy) < Math.max(c.height, r.height) * 1.1;
        if (valid) {
          primary = Math.max(0, c.left - r.right) + Math.abs(dx) * 0.4;
          secondary = Math.abs(dy) * 1.6;
        }
      }

      if (valid) {
        var score = primary + secondary;
        if (score < bestScore) {
          bestScore = score;
          best = el;
        }
      }
    }

    return best;
  }

  function triggerClick(el) {
    if (!el) return;
    try {
      el.click();
    } catch (e) {}
    try {
      el.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true }));
      el.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, cancelable: true }));
    } catch (e) {}
  }

  function getDirection(e) {
    var k = e.key || "";
    var code = e.keyCode || e.which || 0;
    if (k === "ArrowDown" || k === "Down" || code === 40 || code === 20) return "down";
    if (k === "ArrowUp" || k === "Up" || code === 38 || code === 19) return "up";
    if (k === "ArrowRight" || k === "Right" || code === 39 || code === 22) return "right";
    if (k === "ArrowLeft" || k === "Left" || code === 37 || code === 21) return "left";
    return null;
  }

  function isConfirmKey(e) {
    var k = e.key || "";
    var code = e.keyCode || e.which || 0;
    return (
      k === "Enter" ||
      k === " " ||
      k === "Spacebar" ||
      k === "Accept" ||
      k === "Select" ||
      code === 13 ||
      code === 23 ||
      code === 32 ||
      code === 66
    );
  }

  document.addEventListener("keydown", function (e) {
    var active = document.activeElement;
    var tag = active && active.tagName ? active.tagName.toUpperCase() : "";
    var isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    var dir = getDirection(e);
    if (dir) {
      if (isTyping && (dir === "left" || dir === "right")) return;
      var base = currentFocused && isVisible(currentFocused) ? currentFocused : active;
      var next = findNext(base, dir);
      if (next) {
        e.preventDefault();
        e.stopPropagation();
        setFocus(next);
      }
      return;
    }

    if (isConfirmKey(e)) {
      if (isTyping && (e.keyCode === 32 || e.key === " ")) return;
      var target = currentFocused && isVisible(currentFocused) ? currentFocused : active;
      if (target && target !== document.body && target !== document.documentElement) {
        e.preventDefault();
        e.stopPropagation();
        triggerClick(target);
      }
    }
  }, true);

  // Sync visual focus class when mouse or remote focuses an element
  document.addEventListener("focusin", function (e) {
    if (isVisible(e.target)) {
      if (currentFocused && currentFocused !== e.target) {
        currentFocused.classList.remove("stv-dpad-focused");
      }
      currentFocused = e.target;
      e.target.classList.add("stv-dpad-focused");
    }
  });

  function init() {
    injectStyles();
    var items = getFocusableElements();
    if (items.length && (!currentFocused || !isVisible(currentFocused))) {
      setFocus(items[0]);
    }
    if (window.MutationObserver) {
      var obs = new MutationObserver(function () {
        getFocusableElements();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
