import {
  CATEGORIES,
  MOOD_FILTERS,
  AUTHOR_TINCTURE_FLAVORS,
  MENU_ITEMS,
  ITEMS_BY_ID
} from "./menu-data.js";
import {
  DEFAULT_CART_TTL_MS,
  createEmptyCart,
  makeLineKey,
  addLine,
  updateLineQty,
  setLineIce,
  getCartTotals,
  formatRub,
  formatLineModifiers,
  matchesSearchQuery,
  getThumbPhotoPath,
  computeUpsells,
  applyUpsell,
  replaceSinglesWithTinctureSet,
  getReceiptDensity,
  serializeOrder,
  deserializeOrder
} from "./cart-engine.js";
import { icon } from "./icons.js";

const STORAGE_CART = "kitch_active_cart_v1";
const STORAGE_LAST_ORDER = "kitch_last_order_v1";

const TINCTURE_CLUSTERS = [
  { name: "Цитрус и тропики", items: AUTHOR_TINCTURE_FLAVORS.slice(0, 5) },
  { name: "Ягоды", items: AUTHOR_TINCTURE_FLAVORS.slice(5, 10) },
  { name: "Десерт и пряности", items: AUTHOR_TINCTURE_FLAVORS.slice(10, 16) }
];

const HIT_TINCTURE_PRESET = [
  "Цитрус",
  "Смородина",
  "Малина",
  "Солёная карамель",
  "Кремовый лимончелло"
];

const state = {
  category: "cocktails",
  mood: "all",
  query: "",
  cart: createEmptyCart("card"),
  dismissedUpsells: new Set(),
  productModal: null, // { item, variantId, style, ice, flavor, qty }
  picker: null, // { type: 'flavor'|'tincture_set', item, variantId, counts: Map, replaceSingles: boolean }
  flipped: false,
  toastTimer: null,
  searchTimer: null,
  undoAction: null,
  focusStack: [],
  wakeLock: null
};

const el = {
  repeatBanner: document.getElementById("repeatOrderBanner"),
  repeatSummary: document.getElementById("repeatOrderSummary"),
  repeatBtn: document.getElementById("repeatOrderBtn"),
  searchIconSlot: document.getElementById("searchIconSlot"),
  searchInput: document.getElementById("searchInput"),
  searchClear: document.getElementById("searchClear"),
  categoryTabs: document.getElementById("categoryTabs"),
  moodChips: document.getElementById("moodChips"),
  menuContainer: document.getElementById("menuContainer"),
  cartDock: document.getElementById("cartDock"),
  dockUpsellHint: document.getElementById("dockUpsellHint"),
  dockUpsellText: document.getElementById("dockUpsellText"),
  dockUpsellApply: document.getElementById("dockUpsellApply"),
  openCartBtn: document.getElementById("openCartBtn"),
  cartIconSlot: document.getElementById("cartIconSlot"),
  cartQtyBadge: document.getElementById("cartQtyBadge"),
  cartCountLabel: document.getElementById("cartCountLabel"),
  cartUpsellBadge: document.getElementById("cartUpsellBadge"),
  cartTotalLabel: document.getElementById("cartTotalLabel"),
  openReceiptBtn: document.getElementById("openReceiptBtn"),
  cartChevronSlot: document.getElementById("cartChevronSlot"),
  productModal: document.getElementById("productModal"),
  closeProductBtn: document.getElementById("closeProductBtn"),
  productHeroMedia: document.getElementById("productHeroMedia"),
  productHeroBadge: document.getElementById("productHeroBadge"),
  productModalBody: document.getElementById("productModalBody"),
  productModalFoot: document.getElementById("productModalFoot"),
  cartDrawer: document.getElementById("cartDrawer"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawerSub: document.getElementById("cartDrawerSub"),
  cartLinesList: document.getElementById("cartLinesList"),
  upsellSection: document.getElementById("upsellSection"),
  upsellCards: document.getElementById("upsellCards"),
  payCardBtn: document.getElementById("payCardBtn"),
  payCashBtn: document.getElementById("payCashBtn"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  drawerOrderBtn: document.getElementById("drawerOrderBtn"),
  drawerTotalLabel: document.getElementById("drawerTotalLabel"),
  pickerModal: document.getElementById("pickerModal"),
  pickerTitle: document.getElementById("pickerTitle"),
  pickerSub: document.getElementById("pickerSub"),
  pickerBody: document.getElementById("pickerBody"),
  pickerFoot: document.getElementById("pickerFoot"),
  pickerQuickFillBtn: document.getElementById("pickerQuickFillBtn"),
  pickerConfirmBtn: document.getElementById("pickerConfirmBtn"),
  closePickerBtn: document.getElementById("closePickerBtn"),
  receiptModal: document.getElementById("receiptModal"),
  receiptSheet: document.getElementById("receiptSheet"),
  receiptMeta: document.getElementById("receiptMeta"),
  flipReceiptBtn: document.getElementById("flipReceiptBtn"),
  receiptHintIcon: document.getElementById("receiptHintIcon"),
  receiptItems: document.getElementById("receiptItems"),
  rcptPayCard: document.getElementById("rcptPayCard"),
  rcptPayCash: document.getElementById("rcptPayCash"),
  receiptCountMeta: document.getElementById("receiptCountMeta"),
  receiptGrandTotal: document.getElementById("receiptGrandTotal"),
  receiptEditBtn: document.getElementById("receiptEditBtn"),
  receiptDoneBtn: document.getElementById("receiptDoneBtn"),
  toast: document.getElementById("toast"),
  toastText: document.getElementById("toastText"),
  toastUndoBtn: document.getElementById("toastUndoBtn")
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function pluralizeRu(count, one, few, many) {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 19) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

function getPluralPosition(count) {
  return pluralizeRu(count, "позиция", "позиции", "позиций");
}

function getPluralLine(count) {
  return pluralizeRu(count, "строка", "строки", "строк");
}

function initStaticIcons() {
  el.searchIconSlot.innerHTML = icon("search", 18);
  el.searchClear.innerHTML = icon("close", 18);
  el.cartIconSlot.innerHTML = icon("cart", 24);
  el.cartChevronSlot.innerHTML = icon("chevronRight", 18);
  el.closeProductBtn.innerHTML = icon("close", 20);
  el.closeCartBtn.innerHTML = icon("close", 20);
  el.closePickerBtn.innerHTML = icon("close", 20);
  el.clearCartBtn.innerHTML = `${icon("trash", 16)}<span>Очистить</span>`;
  el.flipReceiptBtn.innerHTML = `${icon("rotate", 16)}<span>180°</span>`;
  el.receiptHintIcon.innerHTML = icon("cocktails", 18);
  el.receiptEditBtn.innerHTML = `${icon("arrowLeft", 16)}<span>Изменить</span>`;
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_CART, serializeOrder(state.cart));
  } catch {
    // ignore storage quota errors
  }
}

function loadSavedCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART);
    if (!raw) return;
    const restored = deserializeOrder(raw, ITEMS_BY_ID, { maxAgeMs: DEFAULT_CART_TTL_MS });
    if (restored) {
      state.cart = restored;
    } else {
      localStorage.removeItem(STORAGE_CART);
    }
  } catch {
    // ignore
  }
}

function saveLastOrder(cart) {
  try {
    if (cart.lines.length > 0) {
      localStorage.setItem(STORAGE_LAST_ORDER, serializeOrder(cart));
    }
  } catch {
    // ignore
  }
}

function loadLastOrder() {
  try {
    const raw = localStorage.getItem(STORAGE_LAST_ORDER);
    return raw ? deserializeOrder(raw, ITEMS_BY_ID, { maxAgeMs: null }) : null;
  } catch {
    return null;
  }
}

function isConstrainedNetwork() {
  const conn = navigator?.connection || navigator?.mozConnection || navigator?.webkitConnection;
  if (!conn) return false;
  return Boolean(conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g");
}

async function acquireReceiptWakeLock() {
  if (el.receiptModal.hidden || state.wakeLock) return;
  if (!navigator?.wakeLock || typeof navigator.wakeLock.request !== "function") return;
  try {
    const sentinel = await navigator.wakeLock.request("screen");
    if (el.receiptModal.hidden) {
      sentinel?.release?.().catch(() => {});
      return;
    }
    state.wakeLock = sentinel;
    sentinel?.addEventListener?.("release", () => {
      if (state.wakeLock === sentinel) state.wakeLock = null;
    });
  } catch {
    // Wake Lock недоступен или отклонён системой (например, режим энергосбережения)
  }
}

function releaseReceiptWakeLock() {
  const sentinel = state.wakeLock;
  state.wakeLock = null;
  if (sentinel && typeof sentinel.release === "function") {
    sentinel.release().catch(() => {});
  }
}

function syncToastPosition() {
  requestAnimationFrame(() => {
    if (el.cartDock.hidden) {
      document.documentElement.style.setProperty(
        "--toast-bottom",
        "calc(20px + env(safe-area-inset-bottom))"
      );
      document.body.style.paddingBottom = "calc(40px + env(safe-area-inset-bottom))";
      return;
    }
    const dockHeight = el.cartDock.offsetHeight || 72;
    document.documentElement.style.setProperty(
      "--toast-bottom",
      `calc(${dockHeight + 24}px + env(safe-area-inset-bottom))`
    );
    document.body.style.paddingBottom = `calc(${dockHeight + 36}px + env(safe-area-inset-bottom))`;
  });
}

function hideToast() {
  clearTimeout(state.toastTimer);
  el.toast.hidden = true;
  state.undoAction = null;
}

function showToast(text, undoFn = null) {
  el.toastText.textContent = text;
  state.undoAction = undoFn;
  el.toastUndoBtn.hidden = !undoFn;
  syncToastPosition();
  el.toast.hidden = false;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(hideToast, 3400);
}

function pushModalFocus() {
  if (document.activeElement && document.activeElement !== document.body) {
    state.focusStack.push(document.activeElement);
  }
}

function popModalFocus() {
  const target = state.focusStack.pop();
  if (target && typeof target.focus === "function" && target.isConnected !== false) {
    target.focus();
  }
}

function syncBodyLock() {
  const modals = [el.cartDrawer, el.productModal, el.pickerModal, el.receiptModal];
  const openModals = modals.filter((m) => !m.hidden);
  const anyOpen = openModals.length > 0;
  const topModal = anyOpen ? openModals[openModals.length - 1] : null;

  document.body.classList.toggle("modal-open", anyOpen);

  const bgNodes = [
    document.querySelector(".topbar"),
    document.querySelector(".cat-dock"),
    document.querySelector(".controls-bar"),
    el.menuContainer,
    el.cartDock
  ];
  for (const node of bgNodes) {
    if (node) node.inert = anyOpen;
  }

  for (const modal of modals) {
    if (!modal) continue;
    modal.inert = !modal.hidden && modal !== topModal;
  }
}

function renderRepeatBanner() {
  const last = loadLastOrder();
  if (!last || state.cart.lines.length > 0) {
    el.repeatBanner.hidden = true;
    return;
  }
  const totals = getCartTotals(last);
  const preview = last.lines
    .slice(0, 2)
    .map((l) => (l.qty > 1 ? `${l.name} ×${l.qty}` : l.name))
    .join(", ");
  const extra = last.lines.length > 2 ? ` и ещё ${last.lines.length - 2}` : "";
  el.repeatSummary.textContent = `${preview}${extra} · ${formatRub(totals.totalPrice)}`;
  el.repeatBanner.hidden = false;
}

function renderFilters() {
  el.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
    const selected = state.category === cat.id;
    const label = cat.tileLabel || cat.label;
    return `
      <button class="cat-tab" type="button" role="tab" aria-selected="${selected}" tabindex="${selected ? "0" : "-1"}" data-cat="${cat.id}">
        ${icon(cat.icon || cat.id, 24)}
        <span class="cat-tab-label">${escapeHtml(label)}</span>
      </button>`;
  }).join("");

  el.moodChips.innerHTML = MOOD_FILTERS.map((mood) => {
    const pressed = state.mood === mood.id;
    return `
      <button class="mood-chip" type="button" aria-pressed="${pressed}" data-mood="${mood.id}">
        ${icon(mood.icon || "star", 16)}
        <span>${escapeHtml(mood.label)}</span>
      </button>`;
  }).join("");
}

function getTotalQtyForItem(itemId) {
  return state.cart.lines
    .filter((l) => l.itemId === itemId)
    .reduce((sum, l) => sum + l.qty, 0);
}

function formatCardVolume(item) {
  if (item.variants.length === 1) {
    return item.variants[0].volume;
  }
  if (item.isDraftBeer) return "300 / 500 мл";
  if (item.category === "wine") return "150 / 750 мл";
  const ids = item.variants.map((v) => v.id);
  if (ids.includes("400") && ids.includes("1000")) return "400 мл / 1 л";
  if (ids.includes("200") && ids.includes("1000")) return "200 мл / 1 л";
  return item.variants.map((v) => v.volume).join(" / ");
}

function needsDetailOnQuickAdd(item) {
  return Boolean(
    item.variants.length > 1 ||
      (Array.isArray(item.flavors) && item.flavors.length > 0) ||
      (Array.isArray(item.styles) && item.styles.length > 0)
  );
}

function renderItemCard(item, cardIndex = 99) {
  const inCartQty = getTotalQtyForItem(item.id);
  const isBottle = Boolean(item.photo && item.photo.includes("/bottles/"));
  const isFeatured = Boolean(
    item.isTinctureSet || item.id === "shots_hiroshima" || item.id === "shots_nagasaki"
  );
  const isHit = item.tags.includes("hit");

  const cardClasses = ["item-card"];
  if (inCartQty > 0) cardClasses.push("is-in-cart");
  if (isFeatured) cardClasses.push("item-card--featured");
  if (isBottle) cardClasses.push("is-bottle");

  let badgeHtml = "";
  if (item.isTinctureSet) {
    badgeHtml = `<span class="card-save-badge">−150 ₽</span>`;
  } else if (isHit) {
    badgeHtml = `<span class="card-hit-badge">${icon("flame", 12)}<span>Хит</span></span>`;
  }

  const volText = formatCardVolume(item);
  const minPrice = Math.min(...item.variants.map((v) => v.price));
  const priceHtml =
    item.variants.length > 1
      ? `<span class="card-price-prefix">от</span>${formatRub(minPrice)}`
      : formatRub(minPrice);

  const addAriaLabel = item.isTinctureSet
    ? `Собрать ${item.name}`
    : needsDetailOnQuickAdd(item)
      ? `Выбрать параметры: ${item.name}`
      : `Добавить ${item.name}`;

  const qtyBadgeHtml =
    inCartQty > 0 ? `<span class="card-qty-pill mono">${inCartQty}</span>` : "";

  const thumbPhoto = getThumbPhotoPath(item.photo) || item.photo;
  const useResponsiveSrcset = !isConstrainedNetwork() && thumbPhoto !== item.photo;
  const srcsetAttr = useResponsiveSrcset
    ? ` srcset="${escapeHtml(thumbPhoto)} 400w, ${escapeHtml(item.photo)} 1024w" sizes="(max-width: 699px) 130px, (max-width: 1059px) 160px, 180px"`
    : "";
  const loadingAttr = cardIndex < 6 ? "eager" : "lazy";
  const priorityAttr = cardIndex < 4 ? ' fetchpriority="high"' : "";

  return `
    <article class="${cardClasses.join(" ")}" data-item-id="${item.id}">
      ${badgeHtml}
      <div class="card-media">
        <img
          src="${escapeHtml(thumbPhoto)}"${srcsetAttr}
          alt="${escapeHtml(item.name)}"
          width="240"
          height="300"
          loading="${loadingAttr}"${priorityAttr}
          decoding="async"
        >
      </div>
      <div class="card-body">
        <div class="card-head">
          <h4 class="card-title">
            <button class="card-open-btn" type="button" data-action="open-product" data-id="${item.id}">
              ${escapeHtml(item.name)}
            </button>
          </h4>
          <span class="card-vol mono">${escapeHtml(volText)}</span>
        </div>
      </div>
      <div class="card-footer">
        <div class="card-price mono">${priceHtml}</div>
        <button
          class="card-add-btn ${inCartQty > 0 ? "has-qty" : ""}"
          type="button"
          data-action="quick-add"
          data-id="${item.id}"
          aria-label="${escapeHtml(addAriaLabel)}"
        >
          ${icon("plus", 20)}
          ${qtyBadgeHtml}
        </button>
      </div>
    </article>`;
}

function getFilteredItems() {
  const q = state.query.trim();
  return MENU_ITEMS.filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.mood !== "all" && !item.tags.includes(state.mood)) return false;
    if (q && !matchesSearchQuery(item, q)) return false;
    return true;
  });
}

function syncCatalogCartState() {
  const cards = el.menuContainer.querySelectorAll(".item-card[data-item-id]");
  if (!cards.length) return;
  cards.forEach((card) => {
    const itemId = card.dataset.itemId;
    const qty = getTotalQtyForItem(itemId);
    card.classList.toggle("is-in-cart", qty > 0);
    const btn = card.querySelector(".card-add-btn");
    if (!btn) return;
    btn.classList.toggle("has-qty", qty > 0);
    let pill = btn.querySelector(".card-qty-pill");
    if (qty > 0) {
      if (!pill) {
        pill = document.createElement("span");
        pill.className = "card-qty-pill mono";
        btn.appendChild(pill);
      }
      pill.textContent = String(qty);
    } else if (pill) {
      pill.remove();
    }
  });
}

function attachCardImageFallbacks() {
  el.menuContainer.querySelectorAll(".card-media img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const media = img.parentElement;
        if (!media) return;
        media.classList.add("card-media--fallback");
        media.innerHTML = icon("cocktails", 36);
      },
      { once: true }
    );
  });
}

function renderCatalog() {
  const items = getFilteredItems();
  if (items.length === 0) {
    el.menuContainer.innerHTML = `
      <div class="empty-state">
        <h2>Ничего не найдено</h2>
        <p>Попробуйте сбросить фильтры или изменить запрос поиска</p>
        <button id="resetFiltersBtn" class="btn btn-gold" type="button">Показать всё меню</button>
      </div>`;
    return;
  }

  const catOrder = CATEGORIES.filter((c) => c.id !== "all");
  const sectionsHtml = [];
  let cardIndex = 0;

  for (const cat of catOrder) {
    const catItems = items.filter((it) => it.category === cat.id);
    if (catItems.length === 0) continue;

    const subGroups = [];
    const seenSub = new Map();
    for (const item of catItems) {
      if (!seenSub.has(item.subcategory)) {
        const group = { title: item.subcategory, items: [] };
        seenSub.set(item.subcategory, group);
        subGroups.push(group);
      }
      seenSub.get(item.subcategory).items.push(item);
    }

    const subHtml = subGroups
      .map(
        (grp) => `
        <div class="subcat-group">
          <h3 class="subcat-title">${escapeHtml(grp.title)}</h3>
          <div class="item-grid">
            ${grp.items.map((it) => renderItemCard(it, cardIndex++)).join("")}
          </div>
        </div>`
      )
      .join("");

    sectionsHtml.push(`
      <section class="menu-section" aria-label="${escapeHtml(cat.label)}">
        <div class="section-head">
          <h2 class="section-title">${escapeHtml(cat.label)}</h2>
          <span class="section-count mono">${catItems.length}</span>
        </div>
        ${subHtml}
      </section>`);
  }

  el.menuContainer.innerHTML = sectionsHtml.join("");
  attachCardImageFallbacks();
}

/* ==================== PRODUCT DETAIL BOTTOM SHEET ==================== */
function getVariantHint(item, variant, idx) {
  const v0 = item.variants[0];
  if (item.isDraftBeer && idx === 1) {
    return `Выгоднее: +${variant.price - v0.price}\u00A0₽ за +200 мл`;
  }
  if (item.category === "wine" && variant.id === "bottle") {
    return "5 бокалов в бутылке";
  }
  if (variant.id === "1000") {
    return "Графин на компанию";
  }
  return "";
}

function renderProductModal() {
  const pm = state.productModal;
  if (!pm) return;
  const { item } = pm;
  const variant = item.variants.find((v) => v.id === pm.variantId) || item.variants[0];
  const inCartQty = getTotalQtyForItem(item.id);

  const thumbPhoto = getThumbPhotoPath(item.photo) || item.photo;
  const heroSrcset =
    !isConstrainedNetwork() && thumbPhoto !== item.photo
      ? ` srcset="${escapeHtml(thumbPhoto)} 400w, ${escapeHtml(item.photo)} 1024w" sizes="(max-width: 640px) 88vw, 480px"`
      : "";
  el.productHeroMedia.innerHTML = `
    <img src="${escapeHtml(thumbPhoto)}"${heroSrcset} alt="${escapeHtml(item.name)}" width="320" height="400" decoding="async">`;
  const heroImg = el.productHeroMedia.querySelector("img");
  heroImg?.addEventListener(
    "error",
    () => {
      el.productHeroMedia.innerHTML = icon(item.category || "cocktails", 48);
    },
    { once: true }
  );

  if (item.isTinctureSet) {
    el.productHeroBadge.innerHTML = `<span class="card-save-badge">Выгода 150 ₽</span>`;
    el.productHeroBadge.hidden = false;
  } else if (item.tags.includes("hit")) {
    el.productHeroBadge.innerHTML = `<span class="card-hit-badge">${icon("flame", 12)}<span>Хит</span></span>`;
    el.productHeroBadge.hidden = false;
  } else {
    el.productHeroBadge.hidden = true;
  }

  const tags = [];
  if (item.tags.includes("hit")) {
    tags.push(`<span class="detail-tag detail-tag--hit">${icon("flame", 13)}Популярное</span>`);
  }
  if (item.tags.includes("signature")) {
    tags.push(`<span class="detail-tag">${icon("spark", 13)}Авторский</span>`);
  }
  if (item.tags.includes("classic")) {
    tags.push(`<span class="detail-tag">${icon("star", 13)}Классика</span>`);
  }
  if (item.tags.includes("na")) {
    tags.push(`<span class="detail-tag">${icon("leaf", 13)}Б/А</span>`);
  }
  if (item.isTinctureSet) {
    tags.push(`<span class="detail-tag detail-tag--save">Выгода 150 ₽</span>`);
  }

  const variantsHtml =
    item.variants.length > 1
      ? `
      <div class="selector-group">
        <span class="selector-label">Объём и подача</span>
        <div class="variant-options" role="group" aria-label="Выбор объёма">
          ${item.variants
            .map((v, idx) => {
              const hint = getVariantHint(item, v, idx);
              return `
                <button
                  class="variant-option"
                  type="button"
                  aria-pressed="${v.id === variant.id}"
                  data-pm-action="variant"
                  data-value="${escapeHtml(v.id)}"
                >
                  <span class="variant-option-left">
                    <span class="variant-option-name">${escapeHtml(v.label)}</span>
                    ${hint ? `<span class="variant-option-hint">${hint}</span>` : ""}
                  </span>
                  <span class="variant-option-price mono">${formatRub(v.price)}</span>
                </button>`;
            })
            .join("")}
        </div>
      </div>`
      : "";

  const stylesHtml =
    Array.isArray(item.styles) && item.styles.length > 0
      ? `
      <div class="selector-group">
        <span class="selector-label">Стиль</span>
        <div class="chip-grid" role="group" aria-label="Выбор стиля">
          ${item.styles
            .map(
              (st) => `
              <button
                class="option-chip"
                type="button"
                aria-pressed="${pm.style === st}"
                data-pm-action="style"
                data-value="${escapeHtml(st)}"
              >${escapeHtml(st)}</button>`
            )
            .join("")}
        </div>
      </div>`
      : "";

  const iceHtml =
    Array.isArray(item.iceOptions) && item.iceOptions.length > 0
      ? `
      <div class="selector-group">
        <span class="selector-label">Лёд</span>
        <div class="chip-grid" role="group" aria-label="Выбор льда">
          ${item.iceOptions
            .map(
              (opt) => `
              <button
                class="option-chip"
                type="button"
                aria-pressed="${pm.ice === opt}"
                data-pm-action="ice"
                data-value="${escapeHtml(opt)}"
              >${escapeHtml(opt)}</button>`
            )
            .join("")}
        </div>
      </div>`
      : "";

  const flavorsHtml =
    Array.isArray(item.flavors) && item.flavors.length > 0
      ? `
      <div class="selector-group">
        <span class="selector-label">Вкус</span>
        <div class="chip-grid" role="group" aria-label="Выбор вкуса">
          ${item.flavors
            .map(
              (flv) => `
              <button
                class="option-chip"
                type="button"
                aria-pressed="${pm.flavor === flv}"
                data-pm-action="flavor"
                data-value="${escapeHtml(flv)}"
              >${escapeHtml(flv)}</button>`
            )
            .join("")}
        </div>
      </div>`
      : "";

  const inCartHtml =
    inCartQty > 0
      ? `<div class="product-in-cart-note">${icon("check", 15)}<span>В заказе уже ${inCartQty} шт.</span></div>`
      : "";

  el.productModalBody.innerHTML = `
    <div class="product-head-row">
      <h2 id="productModalTitle" class="product-title">${escapeHtml(item.name)}</h2>
      <span class="product-vol mono">${escapeHtml(variant.volume)}</span>
    </div>
    ${tags.length ? `<div class="product-tags">${tags.join("")}</div>` : ""}
    <p class="product-desc">${escapeHtml(item.description)}</p>
    ${inCartHtml}
    ${variantsHtml}
    ${stylesHtml}
    ${flavorsHtml}
    ${iceHtml}
  `;

  if (item.isTinctureSet) {
    el.productModalFoot.innerHTML = `
      <button class="btn btn-gold drawer-order-cta" type="button" data-pm-action="launch-set">
        Собрать 5 вкусов · ${formatRub(variant.price)}
      </button>`;
  } else {
    const sum = variant.price * pm.qty;
    el.productModalFoot.innerHTML = `
      <div class="stepper" role="group" aria-label="Количество">
        <button class="stepper-btn" type="button" data-pm-action="qty-dec" aria-label="Уменьшить">${icon("minus", 18)}</button>
        <span class="stepper-qty mono">${pm.qty}</span>
        <button class="stepper-btn" type="button" data-pm-action="qty-inc" aria-label="Увеличить">${icon("plus", 18)}</button>
      </div>
      <button class="btn btn-gold drawer-order-cta" type="button" data-pm-action="confirm-add">
        Добавить · <span class="mono">${formatRub(sum)}</span>
      </button>`;
  }
}

function openProductModal(itemId) {
  const item = ITEMS_BY_ID[itemId];
  if (!item) return;
  pushModalFocus();
  state.productModal = {
    item,
    variantId: item.variants[0].id,
    style: Array.isArray(item.styles) && item.styles.length ? item.styles[0] : "",
    ice: Array.isArray(item.iceOptions) && item.iceOptions.length ? item.iceOptions[0] : "",
    flavor: Array.isArray(item.flavors) && item.flavors.length ? item.flavors[0] : "",
    qty: 1
  };
  renderProductModal();
  el.productModal.hidden = false;
  syncBodyLock();
  el.closeProductBtn.focus();
}

function closeProductModal({ restoreFocus = true } = {}) {
  if (el.productModal.hidden) return;
  el.productModal.hidden = true;
  state.productModal = null;
  syncBodyLock();
  if (restoreFocus) popModalFocus();
}

/* ==================== FLOATING CART DOCK ==================== */
function renderCartDock() {
  const totals = getCartTotals(state.cart);
  if (totals.totalQty === 0) {
    el.cartDock.hidden = true;
    el.dockUpsellHint.hidden = true;
    renderRepeatBanner();
    syncToastPosition();
    return;
  }

  el.repeatBanner.hidden = true;
  el.cartDock.hidden = false;
  el.cartQtyBadge.textContent = String(totals.totalQty);
  el.cartTotalLabel.textContent = formatRub(totals.totalPrice);
  el.cartCountLabel.textContent = `${totals.totalQty} ${getPluralPosition(totals.totalQty)}`;

  const upsells = computeUpsells(state.cart, ITEMS_BY_ID, state.dismissedUpsells, 2);

  const topHint = upsells.find(
    (u) =>
      u.type === "beer_upgrade" ||
      u.type === "tincture_set_upgrade" ||
      u.type === "tincture_set_bundle"
  );
  if (topHint) {
    el.dockUpsellHint.hidden = false;
    el.dockUpsellHint.dataset.upsellId = topHint.id;
    el.dockUpsellText.textContent = `${topHint.title} (${topHint.badge})`;
    el.dockUpsellApply.textContent = topHint.ctaLabel;
    el.cartUpsellBadge.hidden = true;
  } else {
    el.dockUpsellHint.hidden = true;
    el.cartUpsellBadge.hidden = upsells.length === 0;
  }

  syncToastPosition();
}

function renderPaymentButtons() {
  const isCard = state.cart.payment !== "cash";
  el.payCardBtn.setAttribute("aria-pressed", String(isCard));
  el.payCashBtn.setAttribute("aria-pressed", String(!isCard));
  el.rcptPayCard.setAttribute("aria-pressed", String(isCard));
  el.rcptPayCash.setAttribute("aria-pressed", String(!isCard));
}

/* ==================== CART DRAWER ==================== */
function renderCartDrawer() {
  const totals = getCartTotals(state.cart);
  if (totals.totalQty === 0) {
    closeCartDrawer();
    return;
  }

  el.cartDrawerSub.textContent = `${totals.totalQty} ${getPluralPosition(totals.totalQty)} · проверьте состав и лёд`;
  el.drawerTotalLabel.textContent = formatRub(totals.totalPrice);

  el.cartLinesList.innerHTML = state.cart.lines
    .map((line) => {
      const key = makeLineKey(line);
      const item = ITEMS_BY_ID[line.itemId];
      const mods = formatLineModifiers(line);
      const lineTotal = line.unitPrice * line.qty;

      const thumbSrc = item?.photo ? getThumbPhotoPath(item.photo) || item.photo : "";
      const thumbHtml = thumbSrc
        ? `<div class="cart-line-thumb"><img src="${escapeHtml(thumbSrc)}" alt="" width="44" height="52" loading="lazy" decoding="async"></div>`
        : "";

      const iceHtml =
        item && Array.isArray(item.iceOptions) && item.iceOptions.length === 2
          ? `<div class="ice-switch" role="group" aria-label="Лёд или подача">
              ${item.iceOptions
                .map(
                  (opt) =>
                    `<button class="ice-btn" type="button" aria-pressed="${line.ice === opt}" data-action="set-ice" data-key="${escapeHtml(key)}" data-ice="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
                )
                .join("")}
            </div>`
          : "";

      return `
        <article class="cart-line">
          <div class="cart-line-top">
            ${thumbHtml}
            <div class="cart-line-info">
              <div class="cart-line-name">${escapeHtml(line.name)}</div>
              <div class="cart-line-mods">${escapeHtml(mods)} · ${formatRub(line.unitPrice)} / шт.</div>
            </div>
            <span class="cart-line-sum mono">${formatRub(lineTotal)}</span>
          </div>
          <div class="cart-line-bottom">
            <div class="stepper">
              <button class="stepper-btn" type="button" data-action="dec-line" data-key="${escapeHtml(key)}" aria-label="Уменьшить">${icon("minus", 18)}</button>
              <span class="stepper-qty mono">${line.qty}</span>
              <button class="stepper-btn" type="button" data-action="inc-line" data-key="${escapeHtml(key)}" aria-label="Увеличить">${icon("plus", 18)}</button>
            </div>
            ${iceHtml}
          </div>
        </article>`;
    })
    .join("");

  el.cartLinesList.querySelectorAll(".cart-line-thumb img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        const box = img.parentElement;
        if (!box) return;
        box.classList.add("card-media--fallback");
        box.innerHTML = icon("cocktails", 20);
      },
      { once: true }
    );
  });

  const upsells = computeUpsells(state.cart, ITEMS_BY_ID, state.dismissedUpsells, 2);
  if (upsells.length > 0) {
    el.upsellSection.hidden = false;
    el.upsellCards.innerHTML = upsells
      .map(
        (u) => `
        <div class="upsell-card">
          <div class="upsell-info">
            <div class="upsell-title-row">
              <span class="upsell-title">${escapeHtml(u.title)}</span>
              <span class="upsell-delta mono">${escapeHtml(u.badge)}</span>
            </div>
            <div class="upsell-sub">${escapeHtml(u.subtitle)}</div>
          </div>
          <div class="upsell-actions">
            <button class="btn btn-gold upsell-apply-btn" type="button" data-action="apply-upsell" data-upsell-id="${escapeHtml(u.id)}">${escapeHtml(u.ctaLabel)}</button>
            <button class="upsell-dismiss" type="button" data-action="dismiss-upsell" data-upsell-id="${escapeHtml(u.id)}" aria-label="Скрыть рекомендацию">${icon("close", 16)}</button>
          </div>
        </div>`
      )
      .join("");
  } else {
    el.upsellSection.hidden = true;
    el.upsellCards.innerHTML = "";
  }

  renderPaymentButtons();
}

function openCartDrawer() {
  if (state.cart.lines.length === 0) return;
  pushModalFocus();
  renderCartDrawer();
  el.cartDrawer.hidden = false;
  syncBodyLock();
  el.closeCartBtn.focus();
}

function closeCartDrawer({ restoreFocus = true } = {}) {
  if (el.cartDrawer.hidden) return;
  el.cartDrawer.hidden = true;
  syncBodyLock();
  if (restoreFocus) popModalFocus();
}

/* ==================== PICKER (5-TINCTURE SET & FLAVOR) ==================== */
function getPickedTotalCount(counts) {
  let sum = 0;
  for (const n of counts.values()) sum += n;
  return sum;
}

function renderTinctureSetPickerBody() {
  const { counts } = state.picker;
  const total = getPickedTotalCount(counts);
  const remaining = Math.max(0, 5 - total);

  el.pickerSub.textContent =
    remaining > 0
      ? `Выбрано ${total} из 5 · выберите ещё ${remaining}`
      : "Выбрано 5 из 5 · готово к заказу (1 250 ₽)";

  el.pickerConfirmBtn.disabled = total !== 5;
  el.pickerConfirmBtn.textContent =
    total === 5 ? "Добавить набор · 1 250 ₽" : `Выберите ещё ${remaining}`;

  el.pickerBody.innerHTML = TINCTURE_CLUSTERS.map(
    (cluster) => `
      <div>
        <h3 class="tinct-cluster-title">${escapeHtml(cluster.name)}</h3>
        <div class="tinct-picker-grid">
          ${cluster.items
            .map((flv) => {
              const cnt = counts.get(flv) || 0;
              return `
                <div class="tinct-flavor-row ${cnt > 0 ? "is-picked" : ""}">
                  <span>${escapeHtml(flv)}</span>
                  <div class="stepper">
                    <button class="stepper-btn" type="button" data-action="tinct-dec" data-flavor="${escapeHtml(flv)}" aria-label="Убрать ${escapeHtml(flv)}">${icon("minus", 16)}</button>
                    <span class="stepper-qty mono">${cnt}</span>
                    <button class="stepper-btn" type="button" data-action="tinct-inc" data-flavor="${escapeHtml(flv)}" aria-label="Добавить ${escapeHtml(flv)}">${icon("plus", 16)}</button>
                  </div>
                </div>`;
            })
            .join("")}
        </div>
      </div>`
  ).join("");
}

function openTinctureSetPicker(prefillFlavors = [], replaceSingles = false) {
  pushModalFocus();
  const counts = new Map();
  for (const flv of prefillFlavors) {
    if (getPickedTotalCount(counts) < 5) {
      counts.set(flv, (counts.get(flv) || 0) + 1);
    }
  }
  state.picker = {
    type: "tincture_set",
    item: ITEMS_BY_ID.tinct_set_5,
    counts,
    replaceSingles
  };

  el.pickerTitle.textContent = "Набор из 5 авторских настоек";
  el.pickerFoot.hidden = false;
  renderTinctureSetPickerBody();
  el.pickerModal.hidden = false;
  syncBodyLock();
  el.closePickerBtn.focus();
}

function closePickerModal({ restoreFocus = true } = {}) {
  if (el.pickerModal.hidden) return;
  el.pickerModal.hidden = true;
  state.picker = null;
  syncBodyLock();
  if (restoreFocus) popModalFocus();
}

/* ==================== ONE-SCREEN BARTENDER RECEIPT ==================== */
function fitReceiptToViewport() {
  if (el.receiptModal.hidden) return;
  const sheet = el.receiptSheet;
  const items = el.receiptItems;
  const tiers = ["xl", "lg", "md", "sm", "xs"];
  const startIdx = Math.max(0, tiers.indexOf(getReceiptDensity(state.cart.lines.length)));

  sheet.classList.remove("is-two-col");
  sheet.style.setProperty("--rcpt-scale", "1");

  const overflows = () =>
    items.scrollHeight > items.clientHeight + 1 || sheet.scrollHeight > sheet.clientHeight + 1;

  for (let i = startIdx; i < tiers.length; i += 1) {
    sheet.dataset.density = tiers[i];
    if (!overflows()) return;
  }

  sheet.classList.add("is-two-col");
  if (!overflows()) return;

  for (let scale = 0.96; scale >= 0.699; scale -= 0.04) {
    sheet.style.setProperty("--rcpt-scale", scale.toFixed(2));
    if (!overflows()) return;
  }
}

function renderReceipt() {
  const totals = getCartTotals(state.cart);
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  el.receiptMeta.textContent = `Менделеева, 14 · ${timeStr}`;
  el.receiptCountMeta.textContent = `${totals.totalQty} ${getPluralPosition(totals.totalQty)} · ${state.cart.lines.length} ${getPluralLine(state.cart.lines.length)}`;
  el.receiptGrandTotal.textContent = formatRub(totals.totalPrice);

  el.receiptItems.innerHTML = state.cart.lines
    .map((line) => {
      const mods = formatLineModifiers(line);
      const lineTotal = line.unitPrice * line.qty;
      return `
        <div class="receipt-row">
          <div class="receipt-row-main">
            <div class="receipt-item-name">${escapeHtml(line.name)}</div>
            ${mods ? `<div class="receipt-item-mods">${escapeHtml(mods)}</div>` : ""}
          </div>
          <div class="receipt-row-num mono">
            <span class="receipt-qty-unit">${line.qty} × ${formatRub(line.unitPrice)}</span>
            <span class="receipt-line-sum">${formatRub(lineTotal)}</span>
          </div>
        </div>`;
    })
    .join("");

  renderPaymentButtons();
  requestAnimationFrame(fitReceiptToViewport);
}

function openReceiptModal() {
  if (state.cart.lines.length === 0) return;
  hideToast();
  const openedFromMainView = el.cartDrawer.hidden && el.productModal.hidden;
  closeCartDrawer({ restoreFocus: false });
  closeProductModal({ restoreFocus: false });
  if (openedFromMainView) pushModalFocus();
  state.flipped = false;
  el.receiptSheet.classList.remove("is-flipped");
  el.flipReceiptBtn.setAttribute("aria-pressed", "false");
  el.receiptModal.hidden = false;
  syncBodyLock();
  renderReceipt();
  acquireReceiptWakeLock();
  el.receiptEditBtn.focus();
}

function closeReceiptModal({ restoreFocus = true } = {}) {
  if (el.receiptModal.hidden) return;
  el.receiptModal.hidden = true;
  state.flipped = false;
  el.receiptSheet.classList.remove("is-flipped");
  releaseReceiptWakeLock();
  syncBodyLock();
  if (restoreFocus) popModalFocus();
}

function refreshAllUI() {
  saveCart();
  syncCatalogCartState();
  renderCartDock();
  if (!el.cartDrawer.hidden) renderCartDrawer();
  if (!el.receiptModal.hidden) renderReceipt();
}

function handleUpsellClick(upsellId) {
  const upsells = computeUpsells(state.cart, ITEMS_BY_ID, state.dismissedUpsells, 4);
  const upsell = upsells.find((u) => u.id === upsellId);
  if (!upsell) return;
  const res = applyUpsell(state.cart, upsell, ITEMS_BY_ID);
  if (res.needsSetPicker) {
    openTinctureSetPicker(res.prefillFlavors, true);
    return;
  }
  state.cart = res.cart;
  refreshAllUI();
  showToast(`Применено: ${upsell.title}`);
}

function selectCategory(catId) {
  state.category = catId;
  if (state.mood !== "all") {
    const hasMatch = MENU_ITEMS.some(
      (item) => (catId === "all" || item.category === catId) && item.tags.includes(state.mood)
    );
    if (!hasMatch) {
      state.mood = "all";
    }
  }
  renderFilters();
  renderCatalog();
  const activeTab = el.categoryTabs.querySelector(`[data-cat="${catId}"]`);
  activeTab?.scrollIntoView?.({ behavior: "smooth", inline: "center", block: "nearest" });
}

function handleQuickAdd(item) {
  if (item.isTinctureSet) {
    openTinctureSetPicker([], false);
    return;
  }
  if (needsDetailOnQuickAdd(item)) {
    openProductModal(item.id);
    return;
  }
  const snapshot = state.cart;
  state.cart = addLine(state.cart, item, { variantId: item.variants[0].id, qty: 1 });
  refreshAllUI();
  showToast(`Добавлено: ${item.name}`, () => {
    state.cart = snapshot;
    refreshAllUI();
  });
}

function bindEvents() {
  el.searchInput.addEventListener("input", () => {
    state.query = el.searchInput.value;
    el.searchClear.hidden = state.query.length === 0;
    clearTimeout(state.searchTimer);
    if (state.query.trim() === "") {
      renderCatalog();
      return;
    }
    state.searchTimer = setTimeout(renderCatalog, 120);
  });

  el.searchClear.addEventListener("click", () => {
    clearTimeout(state.searchTimer);
    state.query = "";
    el.searchInput.value = "";
    el.searchClear.hidden = true;
    renderCatalog();
    el.searchInput.focus();
  });

  el.categoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    selectCategory(btn.dataset.cat);
  });

  el.categoryTabs.addEventListener("keydown", (e) => {
    const currentIdx = CATEGORIES.findIndex((c) => c.id === state.category);
    if (currentIdx < 0) return;
    let nextIdx = -1;
    if (e.key === "ArrowRight") {
      nextIdx = (currentIdx + 1) % CATEGORIES.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (currentIdx - 1 + CATEGORIES.length) % CATEGORIES.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = CATEGORIES.length - 1;
    }
    if (nextIdx < 0) return;
    e.preventDefault();
    const nextCat = CATEGORIES[nextIdx];
    selectCategory(nextCat.id);
    const activeTab = el.categoryTabs.querySelector(`[data-cat="${nextCat.id}"]`);
    activeTab?.focus?.();
  });

  el.moodChips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mood]");
    if (!btn) return;
    const moodId = btn.dataset.mood;
    state.mood = state.mood === moodId ? "all" : moodId;
    renderFilters();
    renderCatalog();
  });

  el.menuContainer.addEventListener("click", (e) => {
    if (e.target.closest("#resetFiltersBtn")) {
      state.category = "all";
      state.mood = "all";
      state.query = "";
      el.searchInput.value = "";
      el.searchClear.hidden = true;
      renderFilters();
      renderCatalog();
      return;
    }

    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const item = ITEMS_BY_ID[actionEl.dataset.id];
    if (!item) return;

    if (action === "quick-add") {
      e.stopPropagation();
      handleQuickAdd(item);
      return;
    }

    if (action === "open-product") {
      openProductModal(item.id);
    }
  });

  // Product Detail Modal interactions
  el.closeProductBtn.addEventListener("click", () => closeProductModal());
  el.productModal.addEventListener("click", (e) => {
    if (e.target === el.productModal) {
      closeProductModal();
      return;
    }
    const btn = e.target.closest("[data-pm-action]");
    if (!btn || !state.productModal) return;

    const act = btn.dataset.pmAction;
    const pm = state.productModal;

    if (act === "variant") {
      pm.variantId = btn.dataset.value;
      renderProductModal();
      return;
    }
    if (act === "style") {
      pm.style = btn.dataset.value;
      renderProductModal();
      return;
    }
    if (act === "ice") {
      pm.ice = btn.dataset.value;
      renderProductModal();
      return;
    }
    if (act === "flavor") {
      pm.flavor = btn.dataset.value;
      renderProductModal();
      return;
    }
    if (act === "qty-dec") {
      if (pm.qty > 1) {
        pm.qty -= 1;
        renderProductModal();
      }
      return;
    }
    if (act === "qty-inc") {
      if (pm.qty < 20) {
        pm.qty += 1;
        renderProductModal();
      }
      return;
    }
    if (act === "launch-set") {
      closeProductModal({ restoreFocus: false });
      openTinctureSetPicker([], false);
      return;
    }
    if (act === "confirm-add") {
      const snapshot = state.cart;
      const { item, variantId, style, ice, flavor, qty } = pm;
      state.cart = addLine(state.cart, item, {
        variantId,
        style,
        ice,
        flavor,
        qty
      });
      closeProductModal();
      refreshAllUI();
      const label = flavor ? `${item.name} (${flavor})` : item.name;
      showToast(`Добавлено: ${label}${qty > 1 ? ` ×${qty}` : ""}`, () => {
        state.cart = snapshot;
        refreshAllUI();
      });
    }
  });

  el.repeatBtn.addEventListener("click", () => {
    const last = loadLastOrder();
    if (!last) return;
    state.cart = last;
    state.dismissedUpsells.clear();
    refreshAllUI();
    showToast("Прошлый заказ восстановлен");
  });

  el.openCartBtn.addEventListener("click", openCartDrawer);
  el.closeCartBtn.addEventListener("click", () => closeCartDrawer());
  el.cartDrawer.addEventListener("click", (e) => {
    if (e.target === el.cartDrawer) closeCartDrawer();
  });

  el.openReceiptBtn.addEventListener("click", openReceiptModal);
  el.drawerOrderBtn.addEventListener("click", openReceiptModal);

  el.dockUpsellApply.addEventListener("click", () => {
    const id = el.dockUpsellHint.dataset.upsellId;
    if (id) handleUpsellClick(id);
  });

  el.cartDrawer.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === "inc-line" || action === "dec-line") {
      const key = btn.dataset.key;
      const line = state.cart.lines.find((l) => makeLineKey(l) === key);
      if (!line) return;
      const delta = action === "inc-line" ? 1 : -1;
      state.cart = updateLineQty(state.cart, key, line.qty + delta);
      refreshAllUI();
      return;
    }

    if (action === "set-ice") {
      state.cart = setLineIce(state.cart, btn.dataset.key, btn.dataset.ice);
      refreshAllUI();
      return;
    }

    if (action === "apply-upsell") {
      handleUpsellClick(btn.dataset.upsellId);
      return;
    }

    if (action === "dismiss-upsell") {
      state.dismissedUpsells.add(btn.dataset.upsellId);
      renderCartDock();
      renderCartDrawer();
    }
  });

  el.clearCartBtn.addEventListener("click", () => {
    const snapshot = state.cart;
    state.cart = createEmptyCart(snapshot.payment);
    state.dismissedUpsells.clear();
    closeCartDrawer();
    refreshAllUI();
    showToast("Корзина очищена", () => {
      state.cart = snapshot;
      refreshAllUI();
    });
  });

  [el.payCardBtn, el.payCashBtn, el.rcptPayCard, el.rcptPayCash].forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cart = { ...state.cart, payment: btn.dataset.payment === "cash" ? "cash" : "card" };
      saveCart();
      renderPaymentButtons();
    });
  });

  el.closePickerBtn.addEventListener("click", () => closePickerModal());
  el.pickerModal.addEventListener("click", (e) => {
    if (e.target === el.pickerModal) closePickerModal();
  });

  el.pickerBody.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn || !state.picker) return;
    const action = btn.dataset.action;

    if ((action === "tinct-inc" || action === "tinct-dec") && state.picker.type === "tincture_set") {
      const flv = btn.dataset.flavor;
      const counts = state.picker.counts;
      const cur = counts.get(flv) || 0;
      const total = getPickedTotalCount(counts);

      if (action === "tinct-inc" && total < 5) {
        counts.set(flv, cur + 1);
      } else if (action === "tinct-dec" && cur > 0) {
        if (cur === 1) counts.delete(flv);
        else counts.set(flv, cur - 1);
      }
      renderTinctureSetPickerBody();
    }
  });

  el.pickerQuickFillBtn.addEventListener("click", () => {
    if (!state.picker || state.picker.type !== "tincture_set") return;
    const counts = state.picker.counts;
    let total = getPickedTotalCount(counts);
    for (const flv of HIT_TINCTURE_PRESET) {
      if (total >= 5) break;
      counts.set(flv, (counts.get(flv) || 0) + 1);
      total += 1;
    }
    let idx = 0;
    while (total < 5 && idx < AUTHOR_TINCTURE_FLAVORS.length) {
      const flv = AUTHOR_TINCTURE_FLAVORS[idx++];
      counts.set(flv, (counts.get(flv) || 0) + 1);
      total += 1;
    }
    renderTinctureSetPickerBody();
  });

  el.pickerConfirmBtn.addEventListener("click", () => {
    if (!state.picker || state.picker.type !== "tincture_set") return;
    const flavors = [];
    for (const [flv, cnt] of state.picker.counts.entries()) {
      for (let i = 0; i < cnt; i += 1) flavors.push(flv);
    }
    if (flavors.length !== 5) return;

    if (state.picker.replaceSingles) {
      state.cart = replaceSinglesWithTinctureSet(state.cart, ITEMS_BY_ID, flavors);
      showToast("Набор из 5 настоек собран (выгода 150 ₽)");
    } else {
      state.cart = addLine(state.cart, ITEMS_BY_ID.tinct_set_5, { setFlavors: flavors, qty: 1 });
      showToast("Добавлен набор из 5 настоек");
    }
    closePickerModal();
    refreshAllUI();
  });

  el.flipReceiptBtn.addEventListener("click", () => {
    state.flipped = !state.flipped;
    el.receiptSheet.classList.toggle("is-flipped", state.flipped);
    el.flipReceiptBtn.setAttribute("aria-pressed", String(state.flipped));
    requestAnimationFrame(fitReceiptToViewport);
  });

  el.receiptEditBtn.addEventListener("click", () => closeReceiptModal());

  el.receiptDoneBtn.addEventListener("click", () => {
    const snapshot = state.cart;
    saveLastOrder(snapshot);
    state.cart = createEmptyCart(snapshot.payment);
    state.dismissedUpsells.clear();
    closeReceiptModal();
    refreshAllUI();
    renderRepeatBanner();
    showToast("Заказ завершён — можно повторить позже", () => {
      state.cart = snapshot;
      refreshAllUI();
    });
  });

  el.toastUndoBtn.addEventListener("click", () => {
    if (typeof state.undoAction === "function") {
      state.undoAction();
    }
    el.toast.hidden = true;
    state.undoAction = null;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!el.pickerModal.hidden) {
      closePickerModal();
    } else if (!el.productModal.hidden) {
      closeProductModal();
    } else if (!el.receiptModal.hidden) {
      closeReceiptModal();
    } else if (!el.cartDrawer.hidden) {
      closeCartDrawer();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && !el.receiptModal.hidden) {
      acquireReceiptWakeLock();
    }
  });

  window.addEventListener("resize", () => {
    syncToastPosition();
    if (!el.receiptModal.hidden) fitReceiptToViewport();
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", () => {
      syncToastPosition();
      if (!el.receiptModal.hidden) fitReceiptToViewport();
    });
  }
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // ignore sw registration errors on unsupported origins
      });
    });
  }
}

function init() {
  initStaticIcons();
  loadSavedCart();
  renderFilters();
  renderCatalog();
  renderCartDock();
  renderRepeatBanner();
  bindEvents();
  registerServiceWorker();
}

init();
