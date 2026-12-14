window.__ModuleLoader__.load({
  id: "@nmai_ch/dsh-selection-followup",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    const React = require("react");
    const { useEffect, useState } = React;

    const HEADER = "关于你上面的回答：";
    const QUOTE_LIMIT = 140;
    const VERSION = "1.0.3";

    const STYLES = `
      .sf-action{corner-shape:round;background:var(--dsw-alias-button-floating-fill,#fff);--dsw-elevation-stroke-color:var(--dsw-alias-border-l3,rgba(0,0,0,.16));box-shadow:var(--dsw-elevation-panel,0 2px 8px rgba(31,35,40,.12));color:var(--dsw-alias-label-primary,#1f2328);font:var(--dsw-font-xs-13,13px/20px system-ui);cursor:pointer;border:none;border-radius:999px;padding:5px 10px}
      .sf-action:hover{background:var(--dsw-alias-button-floating-hover,#f6f8fa)}
      .sf-action:focus-visible{background:var(--dsw-alias-button-floating-hover,#f6f8fa);outline:2px solid var(--dsw-alias-state-business-primary,#0969da);outline-offset:1px}
      .sf-panel{position:fixed;z-index:2147483001;width:300px;padding:10px;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:var(--dsw-elevation-panel,0 12px 32px rgba(31,35,40,.18));font:var(--dsw-font-xxs-12,12px/18px system-ui);color:var(--dsw-alias-label-primary,#1f2328)}
      .sf-chips{display:flex;flex-wrap:wrap;gap:5px}
      .sf-chip{height:26px;padding:0 7px;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:var(--dsw-radius-xs,6px);background:transparent;color:var(--dsw-alias-label-primary,#1f2328);font:var(--dsw-font-xxs-12,12px/18px system-ui);cursor:pointer;white-space:nowrap}
      .sf-chip:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));border-color:var(--dsw-alias-border-l3,rgba(0,0,0,.16))}
      .sf-chip:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#0969da);outline-offset:1px}
      .sf-ai{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}
      .sf-ai .sf-chip{border-style:dashed;color:var(--dsw-alias-label-secondary,#57606a)}
      .sf-input-row{display:flex;gap:6px;margin-top:8px}
      .sf-input{flex:1;min-width:0;height:30px;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:var(--dsw-radius-xs,6px);padding:0 9px;font:var(--dsw-font-xxs-12,12px/18px system-ui);color:var(--dsw-alias-label-primary,#1f2328);background:transparent;outline:none}
      .sf-input::placeholder{color:var(--dsw-alias-label-tertiary,#8b949e)}
      .sf-input:focus{border-color:var(--dsw-alias-state-business-primary,#0969da)}
      .sf-send{height:30px;padding:0 10px;border:1px solid transparent;border-radius:var(--dsw-radius-xs,6px);background:var(--dsw-alias-button-primary-fill,#1f2328);color:var(--dsw-alias-label-primary-inverted,#fff);font:var(--dsw-font-xxs-12,12px/18px system-ui);cursor:pointer}
      .sf-send:hover{background:var(--dsw-alias-button-primary-hover,#333)}
      .sf-send:disabled{opacity:.35;cursor:default}
      .sf-err{margin-top:6px;color:var(--dsw-alias-state-error-primary,#cf222e);font:var(--dsw-font-xxxs-11,11px/16px system-ui)}
      .sf-set{max-width:760px}
      .sf-set-title{margin:0 0 14px;font-size:18px;font-weight:600;color:var(--dsw-alias-label-primary,#1f2328)}
      .sf-set-hint{margin:4px 0 14px;color:var(--dsw-alias-label-tertiary,#8b949e);font-size:13px;line-height:20px}
      .sf-set-row{display:flex;gap:8px;align-items:center;margin-bottom:8px}
      .sf-set-row input{height:30px;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:var(--dsw-radius-xs,6px);padding:0 9px;background:transparent;color:var(--dsw-alias-label-primary,#1f2328);font:var(--dsw-font-xxs-12,12px/18px system-ui);outline:none}
      .sf-set-row input:focus{border-color:var(--dsw-alias-state-business-primary,#0969da)}
      .sf-set-label{width:110px;flex:none}
      .sf-set-q{flex:1;min-width:0}
      .sf-set-del{height:30px;padding:0 9px;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:var(--dsw-radius-xs,6px);background:transparent;color:var(--dsw-alias-label-secondary,#57606a);font:var(--dsw-font-xxs-12,12px/18px system-ui);cursor:pointer}
      .sf-set-del:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}
      .sf-set-foot{display:flex;gap:8px;align-items:center;margin-top:14px}
      .sf-set-btn{height:30px;padding:0 12px;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:var(--dsw-radius-xs,6px);background:transparent;color:var(--dsw-alias-label-primary,#1f2328);font:var(--dsw-font-xxs-12,12px/18px system-ui);cursor:pointer}
      .sf-set-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}
      .sf-set-status{margin-left:4px;color:var(--dsw-alias-label-tertiary,#8b949e);font:var(--dsw-font-xxxs-11,11px/16px system-ui)}
      .sf-set-error{color:var(--dsw-alias-state-error-primary,#cf222e)}
      .sf-stats{margin-top:22px;padding-top:16px;border-top:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1))}
      .sf-stats-row{display:flex;flex-wrap:wrap;gap:14px;margin:6px 0;color:var(--dsw-alias-label-secondary,#57606a);font:var(--dsw-font-xxs-12,12px/18px system-ui)}
      .sf-bars{display:flex;flex-direction:column;gap:6px;margin:12px 0 4px}
      .sf-bar-row{display:flex;align-items:center;gap:8px}
      .sf-bar-label{width:104px;flex:none;color:var(--dsw-alias-label-secondary,#57606a);font:var(--dsw-font-xxs-12,12px/18px system-ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .sf-bar-track{flex:1;height:8px;border-radius:999px;background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));overflow:hidden}
      .sf-bar-fill{display:block;height:100%;border-radius:999px;background:var(--dsw-alias-state-business-primary,#3b82f6);opacity:.7}
      .sf-bar-num{width:32px;flex:none;text-align:right;color:var(--dsw-alias-label-tertiary,#8b949e);font:var(--dsw-font-xxxs-11,11px/16px system-ui)}
      .sf-set-drag{display:flex;align-items:center;justify-content:center;width:12px;color:var(--dsw-alias-label-tertiary,#8b949e);cursor:grab;user-select:none;font-size:13px;line-height:1;flex:none}
      .sf-set-ghost{visibility:hidden;cursor:default}
      .sf-set-row.sf-dragging{opacity:.45}
      .sf-set-row.sf-over{outline:1px dashed var(--dsw-alias-border-l3,rgba(0,0,0,.24));outline-offset:2px;border-radius:var(--dsw-radius-xs,6px)}
      .sf-anchor{position:fixed;z-index:2147482999;display:none;flex-direction:column;gap:6px;align-items:flex-start}
      .sf-anchor-toggle{position:relative;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;padding:0;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:50%;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-secondary,#57606a);box-shadow:var(--dsw-elevation-panel,0 2px 8px rgba(31,35,40,.12));cursor:pointer}
      .sf-anchor-icon{font-size:13px;line-height:1;transform:translateY(-1px)}
      .sf-anchor-count{position:absolute;top:-4px;right:-4px;display:flex;align-items:center;justify-content:center;min-width:14px;height:14px;padding:0 3px;border-radius:999px;background:var(--dsw-alias-state-business-primary,#3b82f6);color:var(--dsw-alias-label-primary-inverted,#fff);font:var(--dsw-font-xxxs-11,10px/14px system-ui)}
      .sf-anchor-toggle:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}
      .sf-anchor-list{display:none;min-width:200px;max-width:300px;padding:6px;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:var(--dsw-elevation-panel,0 12px 32px rgba(31,35,40,.18))}
      .sf-anchor-row{display:block;width:100%;text-align:left;border:0;background:none;padding:6px;border-radius:var(--dsw-radius-xs,6px);color:var(--dsw-alias-label-primary,#1f2328);font:var(--dsw-font-xxs-12,12px/18px system-ui);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .sf-anchor-row:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}
      .sf-anchor-row.is-active{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05));color:var(--dsw-alias-label-primary,#1f2328)}
      .sf-anchor-bar{position:relative;display:flex;align-items:center}
      .sf-anchor-return{position:absolute;left:100%;top:3px;margin-left:10px;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;width:24px;height:24px;padding:0;border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.1));border-radius:50%;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-secondary,#57606a);box-shadow:var(--dsw-elevation-panel,0 2px 8px rgba(31,35,40,.12));cursor:pointer;font:var(--dsw-font-xxxs-11,11px/16px system-ui)}
      .sf-anchor-return:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.05))}
      ::highlight(sf-followup-quote){background-color:rgba(90,140,255,.28)}
      ::highlight(sf-followup-flash){background-color:rgba(255,184,64,.42)}
      ::highlight(sf-followup-quote){background-color:color-mix(in srgb,var(--dsw-alias-state-business-primary,#3b82f6) 22%,transparent)}

    `;

    const DEFAULT_INTENTS = [
      { id: "detail", label: "详细解释", q: "请详细解释这段内容的含义、依据和适用条件。" },
      { id: "plain", label: "通俗解释", q: "请用更通俗的语言解释，并给一个具体例子。" },
      { id: "doubt", label: "我有疑问", q: "我对这段内容有疑问，请指出我可能理解错的地方。" },
      { id: "mismatch", label: "与需求不符", q: "这与我原本的需求不一致，请说明差异并修正。" },
    ];

    const STORE_KEY = "dsh-selection-followup.intents.v1";
    const MAX_INTENTS = 8;
    const MAX_LABEL = 10;

    function normalizeIntents(list) {
      if (!Array.isArray(list)) return DEFAULT_INTENTS.map((it) => ({ ...it }));
      const out = [];
      for (const raw of list) {
        if (!raw || typeof raw.label !== "string" || typeof raw.q !== "string") continue;
        const label = raw.label.trim().slice(0, MAX_LABEL);
        const q = raw.q.trim();
        if (!label || !q) continue;
        out.push({ id: String(raw.id || label), label, q });
        if (out.length >= MAX_INTENTS) break;
      }
      return out.length > 0 ? out : DEFAULT_INTENTS.map((it) => ({ ...it }));
    }

    const intentStore = {
      value: null,
      listeners: new Set(),
      get() {
        if (this.value === null) {
          try {
            this.value = normalizeIntents(JSON.parse(localStorage.getItem(STORE_KEY) || "null"));
          } catch (e) {
            this.value = DEFAULT_INTENTS.map((it) => ({ ...it }));
          }
        }
        return this.value;
      },
      set(next) {
        const clean = normalizeIntents(next);
        this.value = clean;
        try {
          localStorage.setItem(STORE_KEY, JSON.stringify(clean));
        } catch (e) {}
        for (const fn of Array.from(this.listeners)) fn(clean);
      },
      reset() {
        this.set(DEFAULT_INTENTS.map((it) => ({ ...it })));
      },
      subscribe(fn) {
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
      },
    };

    function useIntents() {
      const [list, setList] = useState(intentStore.get());
      useEffect(() => intentStore.subscribe(setList), []);
      return list;
    }

    function clean(s) {
      return String(s || "").replace(/\s+/g, " ").trim();
    }


    // ---------------------------------------------------------------------
    // Record-type anchors: remember where each inserted item came from, show a
    // small badge above the composer, and jump back to the source on click.
    // ---------------------------------------------------------------------
    const anchors = new Map();
    let currentSessionId = null;
    let badgeEl = null;
    let badgeToggle = null;
    let badgeList = null;
    let badgeOpen = false;
    let badgeSignature = "";
    let jumpToken = 0;
    let badgeRows = [];
    let badgeCountEl = null;
    let badgeIndex = 0;
    let returnBtn = null;
    let returnState = null;
    let returnTimer = null;
    const uiDisposers = [];

    function on(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      uiDisposers.push(() => target.removeEventListener(type, fn, opts));
    }

    function disposeBadgeUI() {
      try {
        if (composerObserver) composerObserver.disconnect();
      } catch (e) {}
      composerObserver = null;
      for (const dispose of uiDisposers.splice(0)) {
        try {
          dispose();
        } catch (e) {}
      }
      try {
        if (badgeEl && badgeEl.parentNode) badgeEl.parentNode.removeChild(badgeEl);
      } catch (e) {}
      badgeEl = null;
      badgeToggle = null;
      badgeList = null;
      returnBtn = null;
      badgeSignature = "";
      badgeRows = [];
      badgeOpen = false;
      returnState = null;
    }
    let composerObserver = null;
    let composerClearTimer = null;

    /** The conversation currently rendered; falls back to the last interaction. */
    function activeSessionId() {
      try {
        const host = document.querySelector("[data-conversation-session]");
        const id = host ? host.getAttribute("data-conversation-session") : "";
        if (id) return id;
      } catch (e) {}
      return currentSessionId;
    }

    const ANCHOR_KEY = "dsh-selection-followup.anchors.v1";
    let anchorsLoaded = false;

    function loadAnchorsOnce() {
      if (anchorsLoaded) return;
      anchorsLoaded = true;
      try {
        const raw = JSON.parse(localStorage.getItem(ANCHOR_KEY) || "null");
        if (raw && typeof raw === "object") {
          for (const sid of Object.keys(raw)) {
            const list = raw[sid];
            if (Array.isArray(list) && list.length > 0) anchors.set(sid, list.slice(-20));
          }
        }
      } catch (e) {}
    }

    function persistAnchors() {
      try {
        const out = {};
        for (const [sid, list] of anchors) if (list.length > 0) out[sid] = list;
        localStorage.setItem(ANCHOR_KEY, JSON.stringify(out));
      } catch (e) {}
    }

    /** Map a plain-text offset inside a host element back to a DOM Range. */
    function rangeAtTextOffset(host, start, length) {
      const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
      let acc = 0;
      let node = walker.nextNode();
      let startNode = null;
      let startOffset = 0;
      let endNode = null;
      let endOffset = 0;
      while (node) {
        const len = (node.nodeValue || "").length;
        if (startNode === null && start <= acc + len) {
          startNode = node;
          startOffset = start - acc;
        }
        if (startNode !== null && start + length <= acc + len) {
          endNode = node;
          endOffset = start + length - acc;
          break;
        }
        acc += len;
        node = walker.nextNode();
      }
      if (startNode === null) return null;
      if (endNode === null) {
        endNode = startNode;
        endOffset = Math.min((startNode.nodeValue || "").length, startOffset + length);
      }
      const range = document.createRange();
      range.setStart(startNode, startOffset);
      range.setEnd(endNode, endOffset);
      return range;
    }

    /** Raw text plus 24 characters of context on each side, from the message body. */
    function selectionContext(range) {
      const raw = range.toString();
      let host = null;
      try {
        const el = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
        host = el ? el.closest("[data-text-interaction-source]") : null;
      } catch (e) {}
      if (!host) return { raw, before: "", after: "" };
      try {
        const lead = document.createRange();
        lead.selectNodeContents(host);
        lead.setEnd(range.startContainer, range.startOffset);
        const before = lead.toString().slice(-24);
        const tail = document.createRange();
        tail.selectNodeContents(host);
        tail.setStart(range.endContainer, range.endOffset);
        const after = tail.toString().slice(0, 24);
        return { raw, before, after };
      } catch (e) {
        return { raw, before: "", after: "" };
      }
    }

    function commonPrefix(a, b) {
      let i = 0;
      while (i < a.length && i < b.length && a[i] === b[i]) i += 1;
      return i;
    }

    function commonSuffix(a, b) {
      let i = 0;
      while (i < a.length && i < b.length && a[a.length - 1 - i] === b[b.length - 1 - i]) i += 1;
      return i;
    }

    /** Find the occurrence of a quote whose surrounding text matches the record. */
    function locateRange(host, raw, before, after) {
      const needle = String(raw || "");
      if (!needle || !host) return null;
      const text = host.textContent || "";
      const hits = [];
      let at = text.indexOf(needle);
      while (at >= 0) {
        hits.push(at);
        at = text.indexOf(needle, at + 1);
      }
      if (hits.length === 0) return null;
      let pick = hits[0];
      if (hits.length > 1 && (before || after)) {
        let best = -1;
        for (const index of hits) {
          const lead = text.slice(Math.max(0, index - 24), index);
          const tail = text.slice(index + needle.length, index + needle.length + 24);
          const score = commonSuffix(lead, before || "") + commonPrefix(tail, after || "");
          if (score > best) {
            best = score;
            pick = index;
          }
        }
      }
      return rangeAtTextOffset(host, pick, needle.length);
    }

    function anchorsOf(sessionId) {
      loadAnchorsOnce();
      return sessionId ? anchors.get(sessionId) || [] : [];
    }

    function clearAnchors(sessionId) {
      if (sessionId) anchors.delete(sessionId);
      persistAnchors();
      renderBadge();
    }

    function addAnchor(sessionId, item) {
      if (!sessionId) sessionId = activeSessionId();
      if (!sessionId) return;
      const next = anchorsOf(sessionId).concat([item]).slice(-20);
      anchors.set(sessionId, next);
      while (anchors.size > 10) {
        const oldest = anchors.keys().next().value;
        anchors.delete(oldest);
      }
      persistAnchors();
      renderBadge();
    }

    function drawBoxes(range) {
      if (!range || range.collapsed || !document.body) return null;
      let rects = [];
      try {
        rects = Array.from(range.getClientRects()).filter((r) => r.width > 0 && r.height > 0);
      } catch (e) {
        return null;
      }
      if (rects.length === 0) return null;
      const box = document.createElement("div");
      box.style.cssText =
        "position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2147483000";
      for (const r of rects) {
        const part = document.createElement("div");
        part.style.cssText =
          "position:fixed;pointer-events:none;border-radius:2px;background:rgba(96,150,255,.24);" +
          `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
        box.appendChild(part);
      }
      document.body.appendChild(box);
      return box;
    }

    /** Every scrollable ancestor of the row, nearest first. */
    function scrollableChain(row) {
      const chain = [];
      let node = row.parentElement;
      while (node && node !== document.documentElement) {
        try {
          const style = window.getComputedStyle(node);
          const scrollable =
            /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1;
          if (scrollable) chain.push(node);
        } catch (e) {}
        node = node.parentElement;
      }
      return chain;
    }

    /** The vertical band the reader can see, from the chat top to the composer top. */
    function targetCenterY(row) {
      const area = row.closest("[data-conversation-scroll]");
      const areaRect = area ? area.getBoundingClientRect() : null;
      const top = areaRect ? Math.max(areaRect.top, 0) : 0;
      let bottom = window.innerHeight;
      const seat = document.querySelector("[data-composer-seat]");
      if (seat) {
        const seatRect = seat.getBoundingClientRect();
        if (seatRect.top > top) bottom = Math.min(bottom, seatRect.top);
      }
      return (top + bottom) / 2;
    }

    /** Vertical extent of the quoted sentence, falling back to the row. */
    function quoteRect(row, quote, before, after) {
      const range = locateRange(row, quote, before, after);
      if (range) {
        const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0 && r.height > 0);
        if (rects.length > 0) {
          const top = Math.min(...rects.map((r) => r.top));
          const bottom = Math.max(...rects.map((r) => r.bottom));
          return { top, height: bottom - top };
        }
      }
      const rect = row.getBoundingClientRect();
      return { top: rect.top, height: rect.height };
    }

    function scrollerOfFallback(row) {
      const chain = scrollableChain(row);
      return chain[0] || null;
    }

    function canScroll(el, delta) {
      if (!el) return false;
      const max = el.scrollHeight - el.clientHeight;
      return delta > 0 ? el.scrollTop < max - 1 : el.scrollTop > 1;
    }

    /**
     * Bring the row to the visible center. The browser's scrollIntoView handles
     * nested scrollers correctly; the correction loop then re-centers against the
     * composer-aware band, walking outward through scrollable ancestors.
     */
    function jumpToRow(row, quote, before, after) {
      const range = quote ? locateRange(row, quote, before, after) : null;
      let startEl = range ? range.startContainer.parentElement : null;
      try {
        if (startEl && startEl.scrollIntoView) startEl.scrollIntoView({ block: "center", behavior: "instant" });
        else row.scrollIntoView({ block: "center", behavior: "auto", inline: "nearest" });
      } catch (e) {}
      const chain = scrollableChain(row);
      let frames = 0;
      const tick = () => {
        frames += 1;
        let delta = 0;
        try {
          const rect = quoteRect(row, quote, before, after);
          delta = rect.top + rect.height / 2 - targetCenterY(row);
        } catch (e) {
          return;
        }
        if (Math.abs(delta) < 2) return;
        const scroller = chain.find((el) => canScroll(el, delta));
        if (!scroller) return;
        try {
          scroller.scrollTop += delta;
        } catch (e) {
          return;
        }
        if (frames < 40) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);

      // After a session switch DSH restores its reading position asynchronously;
      // that restore can land just after our jump. Re-center a few times unless the
      // reader has taken over with a real gesture.
      const token = ++jumpToken;
      let userMoved = false;
      const markMoved = () => {
        userMoved = true;
      };
      window.addEventListener("wheel", markMoved, { passive: true, once: true });
      window.addEventListener("touchstart", markMoved, { passive: true, once: true });
      window.addEventListener("pointerdown", markMoved, { passive: true, once: true });
      window.addEventListener("keydown", markMoved, { once: true });
      const recenter = () => {
        if (token !== jumpToken || userMoved) return;
        try {
          if (!row.isConnected) return;
          const scroller = scrollerOfFallback(row);
          if (!scroller) return;
          centerRow(row, scroller);
        } catch (e) {}
      };
      for (const delay of [120, 350, 700, 1200, 1800]) setTimeout(recenter, delay);
      setTimeout(() => {
        window.removeEventListener("wheel", markMoved);
        window.removeEventListener("touchstart", markMoved);
        window.removeEventListener("pointerdown", markMoved);
        window.removeEventListener("keydown", markMoved);
      }, 2000);
      // Report where we ended up so a failed jump is diagnosable from the tooltip.
      setTimeout(() => {
        try {
          const rect = quoteRect(row, quote, before, after);
          const delta = Math.round(rect.top + rect.height / 2 - targetCenterY(row));

        } catch (e) {}
      }, 800);
      return chain[0] || null;
    }

    /** Flash one range: the Highlight API follows content, boxes are a fallback. */
    function flashRange(range) {
      if (!range) return;
      const name = "sf-followup-flash";
      if (window.CSS && window.CSS.highlights && typeof Highlight === "function") {
        try {
          window.CSS.highlights.set(name, new Highlight(range));
          setTimeout(() => {
            try {
              window.CSS.highlights.delete(name);
            } catch (e) {}
          }, 1600);
          return;
        } catch (e) {}
      }
      let box = drawBoxes(range);
      const started = Date.now();
      const tick = () => {
        if (Date.now() - started > 1600) {
          if (box && box.parentNode) box.parentNode.removeChild(box);
          return;
        }
        if (box && box.parentNode) box.parentNode.removeChild(box);
        box = drawBoxes(range);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    function findRow(item) {
      if (item.anchorKey) {
        const same = Array.from(document.querySelectorAll("[data-chat-anchor-key]")).filter(
          (el) => el.getAttribute("data-chat-anchor-key") === item.anchorKey
        );
        const hit =
          same.find((el) => isAssistantKind(el.getAttribute("data-chat-flow-kind"))) ||
          same.find((el) => el.hasAttribute("data-chat-flow-kind")) ||
          same[0];
        if (hit) return hit;
      }
      if (item.turn !== null && item.turn !== undefined) {
        const byTurn = Array.from(document.querySelectorAll("[data-chat-turn]")).filter(
          (el) =>
            Number(el.getAttribute("data-chat-turn")) === Number(item.turn) &&
            el.hasAttribute("data-chat-flow-kind")
        );
        return (
          byTurn.find((el) => isAssistantKind(el.getAttribute("data-chat-flow-kind"))) ||
          byTurn[0] ||
          null
        );
      }
      return null;
    }

    /** Click the transcript's "load earlier" control, if it is available. */
    function loadEarlierOnce() {
      try {
        const buttons = Array.from(document.querySelectorAll("button"));
        const button = buttons.find(
          (el) => !el.disabled && /加载更早|Load earlier/i.test(el.textContent || "")
        );
        if (!button) return false;
        button.click();
        return true;
      } catch (e) {
        return false;
      }
    }

    function paintFlash(row, item) {
      const range = locateRange(row, item.quoteRaw || item.quote, item.before, item.after);
      if (range) {
        flashRange(range);
        return;
      }
      row.style.outline = "2px solid rgba(255,184,64,.75)";
      row.style.outlineOffset = "2px";
      setTimeout(() => {
        row.style.outline = "";
        row.style.outlineOffset = "";
      }, 1400);
    }

    /** Jump to the anchor, loading earlier history when the row is not mounted. */
    function jumpAnchor(item) {
      let attempts = 0;
      const step = () => {
        const row = findRow(item);
        if (row) {
          captureReturnState(row);
          showReturnButton();
          jumpToRow(row, item.quoteRaw || item.quote, item.before, item.after);
          setTimeout(() => paintFlash(row, item), 140);
          return;
        }
        if (attempts >= 8 || !loadEarlierOnce()) {
          if (badgeToggle) {
            badgeToggle.title = "原文未加载";
            if (badgeCountEl) badgeCountEl.textContent = "!";
            setTimeout(() => {
              badgeToggle.title = "引用来源";
              renderBadge();
            }, 3000);
          }
          return;
        }
        attempts += 1;
        if (badgeToggle) badgeToggle.title = "正在加载更早的历史…";
        setTimeout(step, 600);
      };
      step();
    }

    /** Drop anchors whose quote is gone from the draft (item deleted or edited). */
    function pruneAnchors() {
      const sessionId = activeSessionId();
      const list = anchorsOf(sessionId);
      if (list.length === 0) return;
      const seat = document.querySelector("[data-composer-seat]");
      const ed = seat ? seat.querySelector('[contenteditable="true"]') : null;
      const text = ed ? clean(ed.innerText || "") : "";
      if (text === "") {
        clearAnchors(sessionId);
        return;
      }
      const kept = list.filter((item) => {
        const body = item.itemText ? clean(item.itemText) : "";
        if (body) return text.indexOf(body) >= 0;
        return text.indexOf(short(item.quote, 140)) >= 0;
      });
      if (kept.length !== list.length) {
        statsStore.bump("edited");
        anchors.set(sessionId, kept);
        persistAnchors();
        renderBadge();
      }
    }

    function watchComposer() {
      if (composerObserver) return;
      composerObserver = new MutationObserver(() => {
        clearTimeout(composerClearTimer);
        composerClearTimer = setTimeout(pruneAnchors, 250);
      });
      try {
        composerObserver.observe(document.body, {
          childList: true,
          subtree: true,
          characterData: true,
        });
      } catch (e) {
        composerObserver = null;
        return;
      }
      on(
        document,
        "input",
        () => {
          clearTimeout(composerClearTimer);
          composerClearTimer = setTimeout(pruneAnchors, 250);
        },
        true
      );
    }

    function captureReturnState(row) {
      try {
        returnState = scrollableChain(row).map((el) => ({ el, top: el.scrollTop }));
      } catch (e) {
        returnState = null;
      }
    }

    function showReturnButton() {
      if (!returnBtn) return;
      returnBtn.style.display = "inline-flex";
      clearTimeout(returnTimer);
      returnTimer = setTimeout(() => {
        returnBtn.style.display = "none";
      }, 10000);
    }

    function restoreReturn() {
      if (!returnState) return;
      jumpToken += 1;
      for (const entry of returnState) {
        try {
          entry.el.scrollTo({ top: entry.top, behavior: "instant" });
        } catch (e) {
          entry.el.scrollTop = entry.top;
        }
      }
      returnState = null;
      if (returnBtn) returnBtn.style.display = "none";
    }

    function paintActiveRow() {
      badgeRows.forEach((row, index) => {
        row.classList.toggle("is-active", index === badgeIndex);
      });
    }

    function activateIndex(index) {
      const list = anchorsOf(activeSessionId());
      const item = list[index];
      if (!item) return;
      badgeOpen = false;
      statsStore.bump("jumped");
      renderBadge();
      jumpAnchor(item);
    }

    function ensureBadge() {
      if (badgeEl && badgeEl.isConnected) return;
      badgeEl = document.createElement("div");
      badgeEl.className = "sf-anchor";
      badgeEl.setAttribute("data-sf-anchor-badge", "");
      badgeEl.style.display = "none";
      badgeToggle = document.createElement("button");
      badgeToggle.type = "button";
      badgeToggle.className = "sf-anchor-toggle";
      badgeToggle.title = "引用来源";
      const icon = document.createElement("span");
      icon.className = "sf-anchor-icon";
      icon.textContent = "❝";
      badgeCountEl = document.createElement("span");
      badgeCountEl.className = "sf-anchor-count";
      badgeToggle.appendChild(icon);
      badgeToggle.appendChild(badgeCountEl);
      badgeToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        badgeOpen = !badgeOpen;
        renderBadge();
      });
      badgeList = document.createElement("div");
      badgeList.className = "sf-anchor-list";
      returnBtn = document.createElement("button");
      returnBtn.type = "button";
      returnBtn.className = "sf-anchor-return";
      returnBtn.textContent = "返";
      returnBtn.title = "返回上一次位置（⌫）";
      returnBtn.style.display = "none";
      returnBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        restoreReturn();
      });
      const bar = document.createElement("div");
      bar.className = "sf-anchor-bar";
      bar.appendChild(badgeToggle);
      bar.appendChild(returnBtn);
      badgeEl.appendChild(bar);
      badgeEl.appendChild(badgeList);
      on(
        document,
        "keydown",
        (e) => {
          if (!badgeOpen) {
            const active = document.activeElement;
            if (
              returnState &&
              badgeEl &&
              active &&
              badgeEl.contains(active) &&
              (e.key === "Backspace" || e.key === "Delete")
            ) {
              e.preventDefault();
              e.stopPropagation();
              restoreReturn();
            }
            return;
          }
          if (badgeRows.length === 0) return;
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            e.stopPropagation();
            const step = e.key === "ArrowDown" ? 1 : -1;
            badgeIndex = (badgeIndex + step + badgeRows.length) % badgeRows.length;
            paintActiveRow();
          } else if (e.key === "Enter") {
            e.preventDefault();
            e.stopPropagation();
            activateIndex(badgeIndex);
          } else if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            badgeOpen = false;
            renderBadge();
          }
        },
        true
      );
      document.body.appendChild(badgeEl);
      on(
        document,
        "pointerdown",
        (e) => {
          if (badgeOpen && badgeEl && !badgeEl.contains(e.target)) {
            badgeOpen = false;
            renderBadge();
          }
        },
        true
      );
      on(window, "resize", renderBadge);
      on(document, "scroll", renderBadge, true);
      try {
        const sessionObserver = new MutationObserver(() => renderBadge());
        sessionObserver.observe(document.body, {
          attributes: true,
          attributeFilter: ["data-conversation-session"],
          subtree: true,
        });
        uiDisposers.push(() => sessionObserver.disconnect());
      } catch (e) {}
      watchComposer();
    }

    function renderBadge() {
      try {
        ensureBadge();
        const list = anchorsOf(activeSessionId());
        if (list.length === 0) {
          badgeEl.style.display = "none";
          return;
        }
        const seat = document.querySelector("[data-composer-seat]");
        if (!seat) {
          badgeEl.style.display = "none";
          return;
        }
        watchComposer();
        const rect = seat.getBoundingClientRect();
        badgeEl.style.display = "flex";
        badgeEl.style.left = `${Math.max(8, rect.left + 8)}px`;
        badgeEl.style.top = `${Math.max(8, rect.top - 34)}px`;
        if (badgeIndex >= list.length) badgeIndex = 0;
        if (badgeCountEl) badgeCountEl.textContent = String(list.length);
        badgeList.style.display = badgeOpen ? "block" : "none";
        const signature =
          list
            .map((item) => `${item.id}:${item.itemText || item.quote}`)
            .join("||") + (badgeOpen ? "|open" : "|closed");
        if (badgeOpen && (signature !== badgeSignature || badgeList.childNodes.length === 0)) {
          badgeSignature = signature;
          badgeList.innerHTML = "";
          badgeRows = [];
          list.forEach((item, index) => {
            const row = document.createElement("button");
            row.type = "button";
            row.className = "sf-anchor-row";
            row.textContent = `${index + 1}. ${short(item.locator, 20)}`;
            row.title = item.quote;
            row.addEventListener("pointerenter", () => {
              badgeIndex = index;
              paintActiveRow();
            });
            row.addEventListener("pointerup", (e) => {
              if (e.button !== 0) return;
              e.stopPropagation();
              activateIndex(index);
            });
            badgeRows.push(row);
            badgeList.appendChild(row);
          });
          paintActiveRow();
        }
      } catch (e) {}
    }


    // ---------------------------------------------------------------------
    // Local usage counters. Nothing leaves the browser: only numbers, never
    // the text the user selected or typed.
    // ---------------------------------------------------------------------
    const STATS_KEY = "dsh-selection-followup.stats.v1";

    function emptyStats() {
      return {
        exposure: 0,
        opened: 0,
        inserted: 0,
        abandoned: 0,
        jumped: 0,
        edited: 0,
        custom: 0,
        intents: {},
        since: new Date().toISOString().slice(0, 10),
      };
    }

    const statsStore = {
      value: null,
      listeners: new Set(),
      get() {
        if (this.value === null) {
          try {
            const raw = JSON.parse(localStorage.getItem(STATS_KEY) || "null");
            this.value =
              raw && typeof raw === "object"
                ? { ...emptyStats(), ...raw, intents: raw.intents || {} }
                : emptyStats();
          } catch (e) {
            this.value = emptyStats();
          }
        }
        return this.value;
      },
      save() {
        try {
          localStorage.setItem(STATS_KEY, JSON.stringify(this.value));
        } catch (e) {}
        for (const fn of Array.from(this.listeners)) fn(this.value);
      },
      bump(key) {
        const stats = this.get();
        stats[key] = (stats[key] || 0) + 1;
        this.save();
      },
      bumpIntent(id) {
        const stats = this.get();
        const key = id || "unknown";
        stats.intents[key] = (stats.intents[key] || 0) + 1;
        this.save();
      },
      reset() {
        this.value = emptyStats();
        this.save();
      },
      subscribe(fn) {
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
      },
    };

    function useStats() {
      const [stats, setStats] = useState(statsStore.get());
      useEffect(() => statsStore.subscribe(setStats), []);
      return stats;
    }

    let lastExposureAt = 0;
    function bumpExposure() {
      const now = Date.now();
      if (now - lastExposureAt < 1500) return;
      lastExposureAt = now;
      statsStore.bump("exposure");
    }

    function short(s, n) {
      const t = clean(s);
      return t.length > n ? t.slice(0, n - 1) + "…" : t;
    }

    function elementOf(node) {
      if (!node) return null;
      return node.nodeType === 1 ? node : node.parentElement || null;
    }

    function headingText(el) {
      const t = clean(el.innerText || el.textContent || "");
      return t;
    }

    /** Nearest heading that precedes the selection inside the same message body. */
    function nearestHeading(startEl, source) {
      let node = startEl;
      const stop = source || document.body;
      while (node && node !== stop.parentElement) {
        let prev = node.previousElementSibling;
        while (prev) {
          if (/^H[1-6]$/.test(prev.tagName)) return headingText(prev);
          const found = prev.querySelectorAll
            ? prev.querySelectorAll("h1,h2,h3,h4,h5,h6")
            : [];
          if (found.length > 0) return headingText(found[found.length - 1]);
          prev = prev.previousElementSibling;
        }
        if (node === stop) break;
        node = node.parentElement;
      }
      return "";
    }

    /** 1-based position of a list item among its sibling items. */
    /**
     * Describe a list item: its index inside the list, plus which list it is
     * when the message holds more than one. Markdown `-` / `1.` both render
     * as `<li>`; ordered lists read as "第 N 点", unordered as "第 N 项".
     */
    function listInfo(li, source) {
      if (!li || !li.parentElement) return null;
      const items = Array.from(li.parentElement.children).filter(
        (c) => c.tagName === "LI"
      );
      const at = items.indexOf(li);
      if (at < 0) return null;
      const list = li.closest("ol,ul");
      if (!list || (source && !source.contains(list))) return null;
      const root = source || list.ownerDocument || document;
      const lists = root.querySelectorAll
        ? Array.from(root.querySelectorAll("ol,ul")).filter(
            (l) => !l.parentElement || !l.parentElement.closest("ol,ul")
          )
        : [list];
      const listAt = lists.indexOf(list);
      return {
        idx: at + 1,
        ordered: list.tagName === "OL",
        listIdx: listAt < 0 ? 0 : listAt + 1,
        listCount: lists.length,
        list,
      };
    }


    /**
     * The block that introduces a list, used as a human-verifiable label.
     * Ordinals like "the 4th list" are easy to compute but nobody can check
     * them; the lead-in paragraph is what a reader actually points at.
     */
    function leadInOf(list, source) {
      let node = list;
      while (node && node !== source) {
        let prev = node.previousElementSibling;
        while (prev) {
          if (/^H[1-6]$/.test(prev.tagName)) return "";
          if (/^(OL|UL)$/.test(prev.tagName)) {
            prev = prev.previousElementSibling;
            continue;
          }
          const t = clean(prev.innerText || prev.textContent || "");
          if (t) return t.length > 60 ? "" : t;
          prev = prev.previousElementSibling;
        }
        node = node.parentElement;
      }
      return "";
    }

    /**
     * Locate the message that owns the selection. Chat flow items carry the
     * turn number and the node kind, so we can tell how many assistant answers
     * came after this one without relying on headings.
     */
    function flowContext(source) {
      const scroller =
        source.closest("[data-conversation-scroll]") || document.body || document;
      const anchor =
        source.closest("[data-chat-flow-kind]") || source.closest("[data-chat-turn]");
      const turnAttr = anchor ? anchor.getAttribute("data-chat-turn") : null;
      const turn = turnAttr === null ? NaN : Number(turnAttr);
      const kind = anchor ? anchor.getAttribute("data-chat-flow-kind") || "" : "";
      return {
        scroller,
        turn: Number.isSafeInteger(turn) ? turn : null,
        kind,
      };
    }

    /** Assistant rows reach the DOM as `assistant` or `assistant-step`. */
    function isAssistantKind(kind) {
      return typeof kind === "string" && kind.indexOf("assistant") === 0;
    }

    /** How many later turns in the transcript already contain an answer. */
    function laterAssistantTurns(scroller, turn) {
      if (turn === null || !scroller.querySelectorAll) return null;
      const seen = new Set();
      const nodes = scroller.querySelectorAll("[data-chat-flow-kind]");
      for (const el of nodes) {
        if (!isAssistantKind(el.getAttribute("data-chat-flow-kind"))) continue;
        const t = Number(el.getAttribute("data-chat-turn"));
        if (Number.isSafeInteger(t) && t > turn) seen.add(t);
      }
      return seen.size;
    }

    function messageAnchor(later, isUser) {
      if (isUser) return "我之前的消息";
      if (later === null) return "你上面的回答";
      if (later === 0) return "你上一条回答";
      if (later === 1) return "你上上一条回答";
      return `你倒数第 ${later + 1} 条回答`;
    }

    function occurrences(haystack, needle) {
      const h = String(haystack || "");
      const n = String(needle || "");
      if (!n) return 0;
      let count = 0;
      let at = 0;
      while ((at = h.indexOf(n, at)) !== -1) {
        count++;
        at += n.length;
      }
      return count;
    }

    /**
     * Human-readable anchor for the prompt. The agent already has the
     * conversation, so this describes the spot in words instead of offsets.
     * @returns {{ locator: string, needsZhong: boolean }} the phrase plus
     * whether the item sentence still needs the "中" connector.
     */
    function locatorForSelection(quote) {
      const fallback = { locator: "你上面的回答", needsZhong: true, turn: null, anchorKey: "" };
      try {
        const sel = window.getSelection();
        if (!sel || sel.rangeCount === 0) return fallback;
        const range = sel.getRangeAt(0);
        const startEl = elementOf(range.startContainer);
        if (!startEl) return fallback;
        const source = startEl.closest("[data-text-interaction-source]");
        if (!source) return fallback;
        const { scroller, turn, kind } = flowContext(source);
        const row = source.closest("[data-chat-anchor-key]");
        const anchorKey = row ? row.getAttribute("data-chat-anchor-key") || "" : "";
        const later = laterAssistantTurns(scroller, turn);
        let locator = messageAnchor(later, kind === "user");
        let needsZhong = true;
        const heading = nearestHeading(startEl, source);
        if (heading) {
          locator += `中关于「${short(heading, 26)}」的部分`;
          needsZhong = false;
        }
        // A quote that appears once already identifies itself; the extra
        // section/list path only adds length the model does not need.
        const sourceText = clean(source.innerText || source.textContent || "");
        const unique = occurrences(sourceText, clean(quote)) === 1 && clean(quote).length >= 4;
        if (unique) return { locator, needsZhong, turn, anchorKey };
        const info = listInfo(startEl.closest("li"), source);
        if (info) {
          const unit = info.ordered ? "点" : "项";
          const lead = info.listCount > 1 ? leadInOf(info.list, source) : "";
          if (info.listCount > 1 && lead) {
            locator += `，「${short(lead, 18)}」下的第 ${info.idx} ${unit}`;
          } else if (info.listCount > 1) {
            locator += `，第 ${info.listIdx} 个列表的第 ${info.idx} ${unit}`;
          } else {
            locator += `，第 ${info.idx} ${unit}`;
          }
          needsZhong = false;
        } else if (startEl.closest("pre")) {
          locator += "，代码块里";
          needsZhong = false;
        } else if (startEl.closest("table")) {
          locator += "，表格里";
          needsZhong = false;
        }
        return { locator, needsZhong, turn, anchorKey };
      } catch (e) {
        return fallback;
      }
    }

    function anchorRect() {
      try {
        const sel = window.getSelection();
        if (!sel || sel.rangeCount === 0) return null;
        const r = sel.getRangeAt(0).getBoundingClientRect();
        if (!r || (!r.width && !r.height)) return null;
        return r;
      } catch (e) {
        return null;
      }
    }

    const HIGHLIGHT_NAME = "sf-followup-quote";
    let highlightOwner = null;
    let overlayBox = null;

    function clearOverlay() {
      try {
        if (overlayBox && overlayBox.parentNode) overlayBox.parentNode.removeChild(overlayBox);
      } catch (e) {}
      overlayBox = null;
    }

    /** Draw translucent boxes over the range rects; works without the Highlight API. */
    function paintOverlay(range) {
      clearOverlay();
      if (!range || range.collapsed || !document.body) return false;
      let rects = [];
      try {
        rects = Array.from(range.getClientRects()).filter((r) => r.width > 0 && r.height > 0);
      } catch (e) {
        return false;
      }
      if (rects.length === 0) return false;
      const box = document.createElement("div");
      box.setAttribute("data-sf-followup-highlight", "");
      box.style.cssText =
        "position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2147483000";
      for (const r of rects) {
        const part = document.createElement("div");
        part.style.cssText =
          "position:fixed;pointer-events:none;border-radius:2px;background:rgba(96,150,255,.24);" +
          `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
        box.appendChild(part);
      }
      document.body.appendChild(box);
      overlayBox = box;
      return true;
    }

    /**
     * Clicking into our own input collapses the browser selection, which hides
     * the native highlight. Paint the captured range independently: the CSS
     * Highlight API where available, translucent overlay boxes otherwise.
     * @returns "ok" | "overlay" | "none" | "error"
     */
    function paintHighlight(range, owner) {
      try {
        if (!range || range.collapsed) return "none";
        if (window.CSS && window.CSS.highlights && typeof Highlight === "function") {
          window.CSS.highlights.set(HIGHLIGHT_NAME, new Highlight(range));
          highlightOwner = owner;
          return "ok";
        }
        if (paintOverlay(range)) {
          highlightOwner = owner;
          return "overlay";
        }
        return "none";
      } catch (e) {
        return "error";
      }
    }

    function clearHighlight(owner) {
      try {
        if (owner !== undefined && highlightOwner !== null && highlightOwner !== owner) return;
        if (window.CSS && window.CSS.highlights) window.CSS.highlights.delete(HIGHLIGHT_NAME);
        clearOverlay();
        highlightOwner = null;
      } catch (e) {}
    }

    const PANEL_WIDTH = 320;
    const PANEL_HEIGHT = 130;

    function composerTop() {
      try {
        const seat = document.querySelector("[data-composer-seat]");
        if (!seat) return window.innerHeight;
        const r = seat.getBoundingClientRect();
        return r.top > 0 ? r.top : window.innerHeight;
      } catch (e) {
        return window.innerHeight;
      }
    }

    /** Keep the panel inside the chat column and clear of the composer. */
    function placePanel(r) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const left = r
        ? Math.min(Math.max(r.left, 10), Math.max(10, vw - PANEL_WIDTH - 12))
        : 40;
      if (!r) {
        const seat = document.querySelector("[data-composer-seat]");
        const seatTop = seat ? seat.getBoundingClientRect().top : window.innerHeight;
        return {
          left: Math.max(10, Math.round(window.innerWidth / 2 - PANEL_WIDTH / 2)),
          top: Math.max(8, Math.round(seatTop - PANEL_HEIGHT - 8)),
        };
      }
      const limit = composerTop() - 8;
      const below = r.bottom + 10;
      if (below + PANEL_HEIGHT <= limit) return { left, top: below };
      if (r.top - PANEL_HEIGHT - 10 >= 8) return { left, bottom: vh - (r.top - 10) };
      return { left, top: Math.max(8, limit - PANEL_HEIGHT) };
    }

    function readDraftState(state) {
      return state && typeof state.draft === "string" ? state.draft : undefined;
    }

    function noopSubscribe() {
      return undefined;
    }

    /** Fallback when the standard `useInput` prop is unavailable. */
    function draftFromDom() {
      try {
        const seat = document.querySelector("[data-composer-seat]");
        const ed = seat && seat.querySelector('[contenteditable="true"]');
        return ed ? ed.innerText || "" : "";
      } catch (e) {
        return "";
      }
    }

    /** How many numbered follow-up items already sit after our header. */
    function countItems(draft) {
      const text = String(draft || "");
      const at = text.indexOf(HEADER);
      if (at < 0) return 0;
      const body = text.slice(at + HEADER.length);
      const matches = body.match(/(?:^|\n)\s*\d+[.、]\s/g);
      return matches ? matches.length : 0;
    }


    const CHIP_RE = /[\uE100-\uE11D\uFFFC]/u;

    /**
     * Renumber the items after our header so deleting an item never leaves
     * duplicates: 1, 3, 3 becomes 1, 2, 3 on the next insert.
     */
    function renumberItems(text) {
      const at = text.indexOf(HEADER);
      if (at < 0) return text;
      const head = text.slice(0, at + HEADER.length);
      const body = text.slice(at + HEADER.length);
      let n = 0;
      const out = body.replace(
        /(^|\n)(\s*)(\d+)([.、])(\s+)/g,
        (match, lead, space, num, dot, tail) => {
          n += 1;
          return `${lead}${space}${n}${dot}${tail}`;
        }
      );
      return head + out;
    }

    /**
     * Follow-up items are numbered, so they must stay contiguous: append to the
     * end of the draft instead of dropping them at the caret. Text containing
     * reference/quote chips is rebuilt by setDraft only via plain text, which
     * would drop those chips, so it falls back to caret insertion.
     */
    function appendPrompt(inputActions, draft, block, tight) {
      const base = String(draft || "").replace(/\s+$/, "");
      const sep = base === "" ? "" : tight ? "\n" : "\n\n";
      const final = renumberItems(base === "" ? block : base + sep + block);
      if (!CHIP_RE.test(base) && typeof inputActions.setDraft === "function") {
        try {
          inputActions.setDraft(final);
          return true;
        } catch (e) {}
      }
      try {
        const span = inputActions.captureInsertion();
        return inputActions.insertText(final.slice(base.length), span) !== false;
      } catch (e) {
        return false;
      }
    }

    function buildItem(n, locator, needsZhong, quote, question) {
      const shown = short(quote, QUOTE_LIMIT);
      return `${n}. ${locator}${needsZhong ? "中" : ""}提到：“${shown}”。${question}`;
    }

    function FollowupAction({ dismiss, readText, clearSelection, inputActions, useInput }) {
      const [open, setOpen] = useState(false);
      const [text, setText] = useState("");
      const [loc, setLoc] = useState("你上面的回答");
      const [needsZhong, setNeedsZhong] = useState(true);
      const [target, setTarget] = useState({ turn: null, anchorKey: "" });
      const [grabbed] = useState(() => ({ raw: "", before: "", after: "" }));
      const [pos, setPos] = useState({ left: 40, top: 120 });
      const [custom, setCustom] = useState("");
      const [error, setError] = useState("");
      const [ime] = useState(() => ({ composing: false, endedAt: 0 }));
      // Reserved for the upcoming "AI 帮我问" candidates; empty keeps the row hidden.
      const [ai, setAi] = useState([]);

      const intents = useIntents();
      const [owner] = useState(() => ({}));
      const [life] = useState(() => ({ opened: false, inserted: false }));
      const [ui] = useState(() => ({ input: null }));
      const [range, setRange] = useState(null);
      const [hl, setHl] = useState("none");
      const subscribe = typeof useInput === "function" ? useInput : noopSubscribe;
      const hookDraft = subscribe(readDraftState);
      const draft = typeof hookDraft === "string" ? hookDraft : draftFromDom();

      /** Capture and paint the live selection as early as possible. */
      const grabSelection = () => {
        try {
          const sel = window.getSelection();
          if (!sel || sel.rangeCount === 0) return null;
          const next = sel.getRangeAt(0).cloneRange();
          const context = selectionContext(next);
          grabbed.raw = context.raw;
          grabbed.before = context.before;
          grabbed.after = context.after;
          setRange(next);
          setHl(paintHighlight(next, owner));
          return next;
        } catch (e) {
          return null;
        }
      };

      const begin = (event, seed) => {
        if (open) return;
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        const t = readText();
        if (t === null) {
          dismiss();
          return;
        }
        setText(t);
        life.opened = true;
        life.inserted = false;
        statsStore.bump("opened");
        const captured = grabSelection();
        const anchor = locatorForSelection(t);
        setLoc(anchor.locator);
        setNeedsZhong(anchor.needsZhong);
        setTarget({ turn: anchor.turn, anchorKey: anchor.anchorKey });
        setCustom(seed || "");
        setError("");
        setPos(placePanel(anchorRect()));
        setOpen(true);
        setTimeout(() => {
          try {
            if (ui.input) ui.input.focus();
          } catch (e) {}
        }, 30);
      };

      const apply = (question, intentId) => {
        const q = clean(question);
        if (!q) return;
        const t = readText() ?? text;
        const count = countItems(draft);
        const n = count + 1;
        if (intentId) statsStore.bumpIntent(intentId);
        else statsStore.bump("custom");
        const item = buildItem(n, loc, needsZhong, t, q);
        // The header is also the marker our numbering relies on, so it stays;
        // it just gets a connective when the draft already carries user text.
        const hasUserText = count === 0 && draft.trim() !== "";
        const lead = count === 0 ? (hasUserText ? "另外，" : "") + HEADER + "\n" : "";
        const block = lead + item;
        const ok = appendPrompt(inputActions, draft, block, count > 0);
        if (!ok) {
          setError("输入框当前不可编辑，请等本轮结束后重试");
          return;
        }
        statsStore.bump("inserted");
        life.inserted = true;
        addAnchor(currentSessionId, {
          id: n,
          itemText: item.replace(/^\d+[.、]\s*/, ""),
          turn: target.turn,
          anchorKey: target.anchorKey,
          quote: t,
          quoteRaw: grabbed.raw || t,
          before: grabbed.before,
          after: grabbed.after,
          locator: loc,
        });
        setOpen(false);
        setError("");
        clearSelection();
        dismiss();
      };

      useEffect(() => {
        if (open) return;
        const onKey = (e) => {
          if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
          if (e.isComposing) return;
          const active = document.activeElement;
          const tag = active ? active.tagName : "";
          if (tag === "INPUT" || tag === "TEXTAREA") return;
          if (active && active.isContentEditable) return;
          if (e.key === "Enter") {
            begin(e, "");
            return;
          }
          if (e.key.length === 1 && e.key !== " ") {
            begin(e, e.key);
          }
        };
        document.addEventListener("keydown", onKey, true);
        return () => document.removeEventListener("keydown", onKey, true);
      }, [open]);

      useEffect(() => {
        if (!open) return;
        const close = (e) => {
          if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("keydown", close);
        return () => document.removeEventListener("keydown", close);
      }, [open]);

      // The selection is live the moment the action button mounts; grab it then
      // so a later click cannot lose it.
      useEffect(() => {
        grabSelection();
      }, []);

      useEffect(() => {
        if (!open) {
          clearHighlight(owner);
          return;
        }
        if (range) setHl(paintHighlight(range, owner));
      }, [open, range, owner]);

      useEffect(() => () => clearHighlight(owner), [owner]);

      useEffect(
        () => () => {
          if (life.opened && !life.inserted) statsStore.bump("abandoned");
        },
        [life]
      );

      useEffect(() => {
        if (!open || !range) return;
        const reposition = () => {
          if (overlayBox) paintOverlay(range);
        };
        document.addEventListener("scroll", reposition, true);
        window.addEventListener("resize", reposition);
        return () => {
          document.removeEventListener("scroll", reposition, true);
          window.removeEventListener("resize", reposition);
        };
      }, [open, range]);

      return React.createElement(
        React.Fragment,
        null,
        open
          ? null
          : React.createElement(
          "button",
          {
            type: "button",
            className: "sf-action",
            "aria-label": "追问",
            onPointerDown: (e) => {
              e.preventDefault();
              grabSelection();
            },
            onClick: begin,
          },
          "追问"
        ),
        open
          ? React.createElement(
              "div",
              {
                className: "sf-panel",
                title: `dsh-selection-followup v${VERSION}`,
                style: { left: pos.left, top: pos.top, bottom: pos.bottom },
                onPointerDown: (e) => {
                  const tag = e.target && e.target.tagName;
                  e.stopPropagation();
                  if (tag !== "INPUT" && tag !== "TEXTAREA") e.preventDefault();
                },
                onClick: (e) => e.stopPropagation(),
              },
              React.createElement(
                "div",
                { className: "sf-chips" },
                intents.map((it) =>
                  React.createElement(
                    "button",
                    { key: it.id, type: "button", className: "sf-chip", onClick: () => apply(it.q, it.id) },
                    it.label
                  )
                )
              ),
              ai.length
                ? React.createElement(
                    "div",
                    { className: "sf-ai" },
                    ai.map((q, i) =>
                      React.createElement(
                        "button",
                        { key: `ai-${i}`, type: "button", className: "sf-chip", onClick: () => apply(q) },
                        q
                      )
                    )
                  )
                : null,
              React.createElement(
                "div",
                { className: "sf-input-row" },
                React.createElement("input", {
                  ref: (el) => {
                    ui.input = el;
                  },
                  className: "sf-input",
                  value: custom,
                  placeholder: "写你要问的…",
                  onChange: (e) => setCustom(e.target.value),
                  onCompositionStart: () => {
                    ime.composing = true;
                  },
                  onCompositionEnd: () => {
                    ime.composing = false;
                    ime.endedAt = Date.now();
                  },
                  onKeyDown: (e) => {
                    if (e.key !== "Enter") return;
                    // Enter commits an IME composition; never treat that as submit.
                    if (ime.composing) return;
                    if (e.nativeEvent && (e.nativeEvent.isComposing || e.keyCode === 229)) return;
                    if (Date.now() - ime.endedAt < 60) return;
                    e.preventDefault();
                    apply(custom);
                  },
                }),
                React.createElement(
                  "button",
                  {
                    type: "button",
                    className: "sf-send",
                    disabled: !clean(custom),
                    onClick: () => apply(custom),
                  },
                  "添加"
                )
              ),
              error
                ? React.createElement("div", { className: "sf-err" }, error)
                : null
            )
          : null
      );
    }



    /** Read-only usage counters shown on the same settings page. */
    function UsageStats() {
      const stats = useStats();
      const intents = useIntents();
      const rows = Object.keys(stats.intents || {})
        .map((id) => ({
          key: id,
          n: stats.intents[id] || 0,
          label: (intents.find((it) => it.id === id) || {}).label || "已删除的按钮",
        }))
        .filter((row) => row.n > 0)
        .sort((a, b) => b.n - a.n);
      if (stats.custom > 0) rows.push({ key: "__custom", label: "自己写问题", n: stats.custom });
      const max = rows.reduce((value, row) => Math.max(value, row.n), 1);
      const rate = stats.opened > 0 ? Math.round((stats.inserted / stats.opened) * 100) : 0;

      return React.createElement(
        "div",
        { className: "sf-set sf-stats" },
        React.createElement("div", { className: "sf-set-title" }, "使用统计"),
        React.createElement(
          "div",
          { className: "sf-stats-row" },
          React.createElement("span", null, `选中文字 ${stats.exposure} 次`),
          React.createElement("span", null, `打开追问面板 ${stats.opened} 次`),
          React.createElement("span", null, `添加追问 ${stats.inserted} 条`),
          React.createElement("span", null, `打开后放弃 ${stats.abandoned} 次`),
          React.createElement("span", null, `查看原文 ${stats.jumped} 次`)
        ),
        React.createElement(
          "div",
          { className: "sf-stats-row" },
          React.createElement("span", null, `添加率 ${rate}%`),
          React.createElement("span", null, `添加后又改过或删掉 ${stats.edited} 条`)
        ),
        rows.length > 0
          ? React.createElement(
              "div",
              { className: "sf-bars" },
              rows.map((row) =>
                React.createElement(
                  "div",
                  { className: "sf-bar-row", key: row.key },
                  React.createElement("span", { className: "sf-bar-label" }, row.label),
                  React.createElement(
                    "span",
                    { className: "sf-bar-track" },
                    React.createElement("span", {
                      className: "sf-bar-fill",
                      style: { width: `${Math.max(4, Math.round((row.n / max) * 100))}%` },
                    })
                  ),
                  React.createElement("span", { className: "sf-bar-num" }, String(row.n))
                )
              )
            )
          : null,
        React.createElement(
          "div",
          { className: "sf-set-foot" },
          React.createElement(
            "button",
            { type: "button", className: "sf-set-btn", onClick: () => statsStore.reset() },
            "重置统计"
          ),
          React.createElement("span", { className: "sf-set-status" }, `从 ${stats.since} 开始统计`)
        )
      );
    }

    /** Settings section: edit the intent buttons; changes save automatically. */
    function IntentSettings() {
      const saved = useIntents();
      const [draft, setDraft] = useState(saved.map((it) => ({ ...it })));
      const [label, setLabel] = useState("");
      const [question, setQuestion] = useState("");
      const [error, setError] = useState("");
      const [dragFrom, setDragFrom] = useState(null);
      const [dragOver, setDragOver] = useState(null);
      const [live] = useState(() => ({ draft: [] }));
      live.draft = draft;

      useEffect(() => intentStore.subscribe((list) => setDraft(list.map((it) => ({ ...it })))), []);

      const normalizeRows = (rows) =>
        rows
          .map((row) => ({
            ...row,
            label: String(row.label || "").trim(),
            q: String(row.q || "").trim(),
          }))
          .filter((row) => row.label && row.q);

      /** Persist only when every row is complete; otherwise keep the draft. */
      const commit = (rows) => {
        const source = rows || live.draft || [];
        const clean = normalizeRows(source);
        if (clean.length === 0) {
          setError("至少保留一个有效按钮");
          return false;
        }
        if (clean.length !== source.length) {
          setError("有按钮缺少文字或问题，暂未保存");
          return false;
        }
        setError("");
        intentStore.set(clean);
        return true;
      };

      useEffect(
        () => () => {
          const source = live.draft || [];
          const clean = normalizeRows(source);
          if (clean.length > 0 && clean.length === source.length) intentStore.set(clean);
        },
        [live]
      );

      const edit = (index, field, value) => {
        setDraft((rows) => rows.map((row, at) => (at === index ? { ...row, [field]: value } : row)));
        setError("");
      };

      const remove = (index) => {
        const next = live.draft.filter((_, at) => at !== index);
        setDraft(next);
        commit(next);
      };

      const reorder = (from, to) => {
        if (from === to || from < 0 || to < 0) return;
        const next = live.draft.slice();
        const [row] = next.splice(from, 1);
        next.splice(to, 0, row);
        setDraft(next);
        commit(next);
      };

      const add = () => {
        const l = label.trim().slice(0, MAX_LABEL);
        const q = question.trim();
        if (!l || !q) {
          setError("按钮文字和对应问题都不能为空");
          return;
        }
        const current = live.draft || [];
        if (current.length >= MAX_INTENTS) {
          setError(`最多 ${MAX_INTENTS} 个按钮`);
          return;
        }
        const next = current.concat([{ id: `custom-${Date.now()}`, label: l, q }]);
        setDraft(next);
        commit(next);
        setLabel("");
        setQuestion("");
        setError("");
      };

      useEffect(() => {
        const onKey = (event) => {
          if ((event.metaKey || event.ctrlKey) && String(event.key).toLowerCase() === "s") {
            event.preventDefault();
            commit(live.draft);
          }
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
      });

      return React.createElement(
        "div",
        { className: "sf-set" },
        React.createElement("div", { className: "sf-set-title" }, "追问按钮"),
        draft.map((row, index) =>
          React.createElement(
            "div",
            {
              className:
                "sf-set-row" +
                (dragOver === index ? " sf-over" : "") +
                (dragFrom === index ? " sf-dragging" : ""),
              key: row.id || index,
              onDragOver: (e) => {
                e.preventDefault();
                if (dragFrom !== null && dragFrom !== index) setDragOver(index);
              },
              onDragLeave: () => {
                if (dragOver === index) setDragOver(null);
              },
              onDrop: (e) => {
                e.preventDefault();
                if (dragFrom !== null) reorder(dragFrom, index);
                setDragFrom(null);
                setDragOver(null);
              },
            },
            React.createElement("input", {
              className: "sf-set-label",
              value: row.label,
              maxLength: MAX_LABEL,
              placeholder: "按钮文字",
              onChange: (e) => edit(index, "label", e.target.value),
              onBlur: () => commit(live.draft),
            }),
            React.createElement("input", {
              className: "sf-set-q",
              value: row.q,
              placeholder: "对应的问题",
              onChange: (e) => edit(index, "q", e.target.value),
              onBlur: () => commit(live.draft),
            }),
            React.createElement(
              "button",
              { type: "button", className: "sf-set-del", onClick: () => remove(index) },
              "删除"
            ),
            React.createElement(
              "span",
              {
                className: "sf-set-drag",
                title: "拖动排序",
                draggable: true,
                onDragStart: (e) => {
                  setDragFrom(index);
                  try {
                    e.dataTransfer.effectAllowed = "move";
                    e.dataTransfer.setData("text/plain", String(index));
                    e.dataTransfer.setDragImage(e.currentTarget, 6, 12);
                  } catch (err) {}
                },
                onDragEnd: () => {
                  setDragFrom(null);
                  setDragOver(null);
                },
              },
              "⠿"
            )
          )
        ),
        React.createElement(
          "div",
          { className: "sf-set-row" },
          React.createElement("input", {
            className: "sf-set-label",
            value: label,
            maxLength: MAX_LABEL,
            placeholder: "新按钮文字",
            onChange: (e) => {
              setLabel(e.target.value);
              setError("");
            },
          }),
          React.createElement("input", {
            className: "sf-set-q",
            value: question,
            placeholder: "新按钮对应的问题",
            onChange: (e) => {
              setQuestion(e.target.value);
              setError("");
            },
            onKeyDown: (e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add();
              }
            },
          }),
          React.createElement(
            "button",
            { type: "button", className: "sf-set-del", onClick: add },
            "添加"
          )
        ),
        React.createElement(
          "div",
          { className: "sf-set-foot" },
          React.createElement(
            "span",
            { className: error ? "sf-set-status sf-set-error" : "sf-set-status" },
            error
          )
        ),
        React.createElement(UsageStats)
      );
    }

    const inject = ["slots", "sessions", "uiConversation"];

    function apply(ctx) {
      const style = document.createElement("style");
      style.setAttribute("data-dsh-selection-followup", "");
      style.textContent = STYLES;
      document.head.appendChild(style);
      ctx.effect(() => () => style.remove());
      ctx.effect(() => () => disposeBadgeUI());

      renderBadge();

      ctx.effect(() =>
        ctx.uiConversation.interactions.register({
          id: "followup",
          onInteraction(request) {
            currentSessionId = request.sessionId;
            if (request.trigger !== "selection" || request.readText() === null) return;
            const binding = ctx.sessions.binding(request.sessionId);
            if (binding === undefined) return;
            const session = binding.session.getSnapshot();
            if (session.removed) return;
            if (session.subagent !== null && (session.subagent.address.mode !== "continuable" || session.subagent.parentAvailable !== true)) return;
            bumpExposure();
            request.open();
          },
        })
      );

      // A failed section registration must not take the selection action down.
      ctx.slots.inject("settings.section", () => {
        try {
          return ctx.slots.register(
            { name: "settings.section", id: "followup", order: 40, label: "追问" },
            IntentSettings
          );
        } catch (e) {
          return () => {};
        }
      });

      ctx.slots.inject("conversation.chat.text-interaction", () =>
        ctx.slots.register(
          { name: "conversation.chat.text-interaction", key: "followup" },
          FollowupAction
        )
      );
    }

    exports.apply = apply;
    exports.inject = inject;
    exports.name = "selection-followup";
    exports.version = VERSION;
    // Exposed for the local test harness; not part of the plugin contract.
    exports.__internals = { HEADER, countItems, buildItem, short, clean, messageAnchor, placePanel, listInfo, leadInOf, occurrences, appendPrompt, renumberItems, isAssistantKind, normalizeIntents, DEFAULT_INTENTS };
    return module.exports;
  },
});
