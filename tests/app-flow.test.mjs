import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ITEMS_BY_ID } from "../js/menu-data.js";
import { formatRub } from "../js/cart-engine.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const guestMenuRoot = path.resolve(__dirname, "..");

/**
 * Минимальный HTML-DOM harness без внешних зависимостей для сквозной проверки js/app.js.
 * Парсит реальные id и классы из index.html и рендер-разметку app.js.
 */
function createDomEnvironment() {
  const docListeners = new Map();
  const winListeners = new Map();

  class MiniClassList {
    constructor(el) {
      this._el = el;
      this._set = new Set();
    }
    _syncFromString(str) {
      this._set = new Set(String(str || "").split(/\s+/).filter(Boolean));
    }
    add(...cls) {
      cls.forEach((c) => c && this._set.add(c));
    }
    remove(...cls) {
      cls.forEach((c) => this._set.delete(c));
    }
    toggle(c, force) {
      if (force === undefined) {
        if (this._set.has(c)) {
          this._set.delete(c);
          return false;
        }
        this._set.add(c);
        return true;
      }
      if (force) this._set.add(c);
      else this._set.delete(c);
      return Boolean(force);
    }
    contains(c) {
      return this._set.has(c);
    }
    toString() {
      return Array.from(this._set).join(" ");
    }
  }

  function decodeEntities(s) {
    return s
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&");
  }

  function toCamel(k) {
    return k.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
  }

  function parseHtmlFragment(html, ownerDoc) {
    const root = new MiniElement("fragment", ownerDoc);
    const stack = [root];
    const voidTags = new Set(["img", "input", "br", "hr", "meta", "link", "path", "circle", "line", "rect", "polygon", "polyline"]);
    const tokenRe = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9-]+)\s*>|<([a-zA-Z0-9-]+)([^>]*?)(\/?)>|([^<]+)/g;
    let match;

    while ((match = tokenRe.exec(html)) !== null) {
      const parent = stack[stack.length - 1];
      if (match[1]) {
        const closing = match[1].toLowerCase();
        for (let i = stack.length - 1; i > 0; i -= 1) {
          if (stack[i].tagName === closing) {
            stack.length = i;
            break;
          }
        }
      } else if (match[2]) {
        const tag = match[2].toLowerCase();
        const attrStr = match[3] || "";
        const selfClose = Boolean(match[4]) || voidTags.has(tag);
        const node = new MiniElement(tag, ownerDoc);

        const attrRe = /([a-zA-Z0-9_:-]+)(?:\s*=\s*"([^"]*)"|\s*=\s*'([^']*)'|\s*=\s*([^\s"'=<>`]+))?/g;
        let am;
        while ((am = attrRe.exec(attrStr)) !== null) {
          const name = am[1];
          const val = decodeEntities(am[2] ?? am[3] ?? am[4] ?? "");
          node.setAttribute(name, val);
        }
        parent.appendChild(node);
        if (!selfClose) stack.push(node);
      } else if (match[5]) {
        const txt = decodeEntities(match[5]);
        if (txt.trim()) {
          parent._textParts.push(txt);
        }
      }
    }
    return root.children;
  }

  class MiniElement {
    constructor(tagName, ownerDoc) {
      this.tagName = tagName.toLowerCase();
      this.ownerDocument = ownerDoc;
      this.id = "";
      this.parentElement = null;
      this.children = [];
      this.attributes = new Map();
      this.dataset = {};
      this.classList = new MiniClassList(this);
      this.hidden = false;
      this.disabled = false;
      this.inert = false;
      this.value = "";
      this.isConnected = true;
      this.offsetHeight = 72;
      this.scrollHeight = 200;
      this.clientHeight = 600;
      this._listeners = new Map();
      this._textParts = [];
      this._rawInnerHtml = "";
      this.style = {
        _props: new Map(),
        setProperty(k, v) {
          this._props.set(k, v);
        }
      };
    }

    get className() {
      return this.classList.toString();
    }
    set className(val) {
      this.classList._syncFromString(val);
    }

    get textContent() {
      if (this.children.length === 0) return this._textParts.join("");
      const own = this._textParts.join(" ");
      const kids = this.children.map((c) => c.textContent).join(" ");
      return `${own} ${kids}`.replace(/[ \t\r\n]+/g, " ").trim();
    }
    set textContent(val) {
      this.children = [];
      this._textParts = [String(val ?? "")];
      this._rawInnerHtml = String(val ?? "");
    }

    get innerHTML() {
      return this._rawInnerHtml;
    }
    set innerHTML(html) {
      this._rawInnerHtml = String(html ?? "");
      this.children = [];
      this._textParts = [];
      for (const child of parseHtmlFragment(this._rawInnerHtml, this.ownerDocument)) {
        this.appendChild(child);
      }
    }

    setAttribute(name, value) {
      const lower = name.toLowerCase();
      const str = String(value);
      this.attributes.set(lower, str);
      if (lower === "id") this.id = str;
      else if (lower === "class") this.classList._syncFromString(str);
      else if (lower === "hidden") this.hidden = true;
      else if (lower === "disabled") this.disabled = true;
      else if (lower.startsWith("data-")) {
        this.dataset[toCamel(lower.slice(5))] = str;
      }
    }

    getAttribute(name) {
      return this.attributes.get(name.toLowerCase()) ?? null;
    }

    appendChild(child) {
      child.parentElement = this;
      child.isConnected = true;
      this.children.push(child);
      return child;
    }

    remove() {
      if (!this.parentElement) return;
      this.parentElement.children = this.parentElement.children.filter((c) => c !== this);
      this.parentElement = null;
      this.isConnected = false;
    }

    matches(selector) {
      const sel = selector.trim();
      if (sel.startsWith("#")) return this.id === sel.slice(1);
      const tagAndRest = sel.match(/^([a-z0-9-]+)?((?:\.[a-zA-Z0-9_-]+)*)((?:\[[^\]]+\])*)$/);
      if (!tagAndRest) return false;
      const [, tag, classesStr, attrsStr] = tagAndRest;
      if (tag && this.tagName !== tag.toLowerCase()) return false;
      if (classesStr) {
        for (const cls of classesStr.split(".").filter(Boolean)) {
          if (!this.classList.contains(cls)) return false;
        }
      }
      if (attrsStr) {
        const attrRe = /\[([a-zA-Z0-9_-]+)(?:="([^"]*)")?\]/g;
        let am;
        while ((am = attrRe.exec(attrsStr)) !== null) {
          const [, aName, aVal] = am;
          const actual = this.getAttribute(aName);
          if (aVal === undefined) {
            if (actual === null) return false;
          } else if (actual !== aVal) {
            return false;
          }
        }
      }
      return true;
    }

    closest(selector) {
      let cur = this;
      while (cur) {
        if (cur.matches(selector)) return cur;
        cur = cur.parentElement;
      }
      return null;
    }

    querySelectorAll(selector) {
      const parts = selector.trim().split(/\s+/);
      const out = [];
      const walk = (node) => {
        for (const child of node.children) {
          if (parts.length === 1) {
            if (child.matches(parts[0])) out.push(child);
          } else if (parts.length === 2) {
            if (child.matches(parts[1]) && child.parentElement?.closest(parts[0])) {
              out.push(child);
            }
          }
          walk(child);
        }
      };
      walk(this);
      return out;
    }

    querySelector(selector) {
      return this.querySelectorAll(selector)[0] || null;
    }

    focus() {
      this.ownerDocument.activeElement = this;
    }

    scrollIntoView() {}

    addEventListener(type, fn) {
      if (!this._listeners.has(type)) this._listeners.set(type, []);
      this._listeners.get(type).push(fn);
    }

    dispatchEvent(event) {
      event.target = event.target || this;
      event.preventDefault = event.preventDefault || (() => { event.defaultPrevented = true; });
      event.stopPropagation = event.stopPropagation || (() => { event._stopped = true; });
      let cur = this;
      while (cur && !event._stopped) {
        const handlers = cur._listeners.get(event.type) || [];
        for (const fn of handlers) fn(event);
        cur = cur.parentElement;
      }
      if (!event._stopped) {
        const dHandlers = docListeners.get(event.type) || [];
        for (const fn of dHandlers) fn(event);
      }
    }

    click() {
      this.dispatchEvent({ type: "click" });
    }
  }

  const document = {
    body: null,
    documentElement: null,
    activeElement: null,
    visibilityState: "visible",
    createElement(tag) {
      return new MiniElement(tag, document);
    },
    getElementById(id) {
      return document.body.querySelector(`#${id}`);
    },
    querySelector(sel) {
      return document.body.querySelector(sel);
    },
    querySelectorAll(sel) {
      return document.body.querySelectorAll(sel);
    },
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    },
    dispatchEvent(event) {
      event.preventDefault = event.preventDefault || (() => { event.defaultPrevented = true; });
      for (const fn of docListeners.get(event.type) || []) fn(event);
    }
  };

  document.documentElement = new MiniElement("html", document);
  document.body = new MiniElement("body", document);
  document.activeElement = document.body;

  const html = fs.readFileSync(path.join(guestMenuRoot, "index.html"), "utf8");
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  assert.ok(bodyMatch, "Failed to parse <body> from index.html");
  document.body.innerHTML = bodyMatch[1];

  const storageMap = new Map();
  const localStorage = {
    getItem: (k) => (storageMap.has(k) ? storageMap.get(k) : null),
    setItem: (k, v) => storageMap.set(k, String(v)),
    removeItem: (k) => storageMap.delete(k),
    clear: () => storageMap.clear()
  };

  let wakeLockRequests = 0;
  let wakeLockReleases = 0;
  const navigatorMock = {
    connection: { saveData: false, effectiveType: "4g" },
    wakeLock: {
      async request(type) {
        assert.equal(type, "screen");
        wakeLockRequests += 1;
        return {
          addEventListener() {},
          async release() {
            wakeLockReleases += 1;
          }
        };
      }
    }
  };

  const windowMock = {
    addEventListener(type, fn) {
      if (!winListeners.has(type)) winListeners.set(type, []);
      winListeners.get(type).push(fn);
    }
  };

  return {
    document,
    window: windowMock,
    localStorage,
    navigator: navigatorMock,
    getWakeLockStats: () => ({ requests: wakeLockRequests, releases: wakeLockReleases })
  };
}

test("app_e2e_flow_search_tablist_add_in_place_receipt_inert_and_wakelock", async () => {
  const env = createDomEnvironment();
  const prevGlobals = {
    document: globalThis.document,
    window: globalThis.window,
    localStorage: globalThis.localStorage,
    requestAnimationFrame: globalThis.requestAnimationFrame
  };
  const prevNavigatorDesc = Object.getOwnPropertyDescriptor(globalThis, "navigator");

  globalThis.document = env.document;
  globalThis.window = env.window;
  globalThis.localStorage = env.localStorage;
  globalThis.requestAnimationFrame = (cb) => {
    cb();
    return 1;
  };
  Object.defineProperty(globalThis, "navigator", {
    value: env.navigator,
    configurable: true,
    writable: true
  });

  try {
    // Импортируем реальный js/app.js (query-параметр гарантирует свежий запуск)
    await import(`../js/app.js?test=${Date.now()}`);

    const { document } = env;
    const menuContainer = document.getElementById("menuContainer");
    const cartDock = document.getElementById("cartDock");
    const receiptModal = document.getElementById("receiptModal");
    const searchInput = document.getElementById("searchInput");
    const categoryTabs = document.getElementById("categoryTabs");

    // 1. Стартовый рендер: карточки используют 400w миниатюры и srcset
    const initialCards = menuContainer.querySelectorAll(".item-card");
    assert.ok(initialCards.length > 0, "Initial catalog should render items");
    const firstImg = initialCards[0].querySelector("img");
    assert.ok(firstImg.getAttribute("src").includes("/assets/photos/thumbs/"));
    assert.ok(firstImg.getAttribute("srcset").includes("400w"));
    assert.equal(firstImg.getAttribute("loading"), "eager");
    assert.equal(firstImg.getAttribute("fetchpriority"), "high");

    // 2. Клавиатурная навигация по вкладкам категорий (role="tablist")
    const cocktailsTab = categoryTabs.querySelector('[data-cat="cocktails"]');
    assert.equal(cocktailsTab.getAttribute("tabindex"), "0");
    categoryTabs.dispatchEvent({ type: "keydown", key: "ArrowRight" });
    const tincturesTab = categoryTabs.querySelector('[data-cat="tinctures"]');
    assert.equal(tincturesTab.getAttribute("aria-selected"), "true");
    assert.equal(tincturesTab.getAttribute("tabindex"), "0");

    // 3. Поиск «стелла» находит Stella Artois 5% (через aliases), «мед» находит Мёд (ё -> е)
    const allTab = categoryTabs.querySelector('[data-cat="all"]');
    allTab.click();

    searchInput.value = "стелла";
    searchInput.dispatchEvent({ type: "input" });
    await new Promise((r) => setTimeout(r, 150));
    assert.ok(
      menuContainer.querySelector('[data-item-id="beer_stella"]'),
      "Search 'стелла' should match Stella Artois 5%"
    );

    searchInput.value = "мед";
    searchInput.dispatchEvent({ type: "input" });
    await new Promise((r) => setTimeout(r, 150));
    assert.ok(
      menuContainer.querySelector('[data-item-id="addon_honey"]'),
      "Search 'мед' should match Мёд"
    );

    // Очищаем поиск и переходим в Коктейли
    document.getElementById("searchClear").click();
    categoryTabs.querySelector('[data-cat="cocktails"]').click();

    // 4. Быстрое добавление напитка: DOM-узел карточки обновляется на месте без перерисовки каталога
    const negroniCardBefore = menuContainer.querySelector('[data-item-id="negroni"]');
    assert.ok(negroniCardBefore, "Negroni card must exist in cocktails");
    const addBtn = negroniCardBefore.querySelector('[data-action="quick-add"]');
    addBtn.focus();
    addBtn.click();

    const negroniCardAfter = menuContainer.querySelector('[data-item-id="negroni"]');
    assert.equal(
      negroniCardAfter,
      negroniCardBefore,
      "Cart mutation must update card in-place without destroying catalog DOM"
    );
    assert.equal(negroniCardAfter.classList.contains("is-in-cart"), true);
    assert.equal(cartDock.hidden, false);
    assert.equal(document.getElementById("cartQtyBadge").textContent, "1");

    // 5. Открытие чека: фон становится inert, запрашивается Wake Lock, чек содержит Негрони и сумму
    const openReceiptBtn = document.getElementById("openReceiptBtn");
    openReceiptBtn.focus();
    openReceiptBtn.click();
    await new Promise((r) => setTimeout(r, 10));

    assert.equal(receiptModal.hidden, false);
    assert.equal(menuContainer.inert, true, "Background menu must be inert while receipt is open");
    assert.equal(cartDock.inert, true, "Cart dock must be inert while receipt is open");
    assert.equal(env.getWakeLockStats().requests, 1, "Receipt must request screen Wake Lock");
    assert.match(document.getElementById("receiptItems").textContent, /Негрони/);
    assert.equal(
      document.getElementById("receiptGrandTotal").textContent,
      formatRub(ITEMS_BY_ID.negroni.variants[0].price)
    );

    // 6. Закрытие чека: inert снят, Wake Lock освобождён, фокус возвращён на кнопку открытия
    document.getElementById("receiptEditBtn").click();
    assert.equal(receiptModal.hidden, true);
    assert.equal(menuContainer.inert, false);
    assert.equal(env.getWakeLockStats().releases, 1, "Closing receipt must release Wake Lock");
    assert.equal(document.activeElement, openReceiptBtn, "Focus must return to trigger button");
  } finally {
    globalThis.document = prevGlobals.document;
    globalThis.window = prevGlobals.window;
    globalThis.localStorage = prevGlobals.localStorage;
    globalThis.requestAnimationFrame = prevGlobals.requestAnimationFrame;
    if (prevNavigatorDesc) {
      Object.defineProperty(globalThis, "navigator", prevNavigatorDesc);
    }
  }
});
