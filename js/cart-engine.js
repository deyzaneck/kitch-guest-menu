/**
 * Логика корзины, тихих модификаторов, контекстных апселлов и расчёта плотности чека Kitch.
 * Чистый ES-модуль без побочных эффектов — одинаково работает в браузере и Node.js.
 */

export const MAX_LINE_QTY = 20;
export const DEFAULT_CART_TTL_MS = 8 * 60 * 60 * 1000; // 8 часов

function clampQty(qty) {
  const n = Math.round(Number(qty));
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.min(MAX_LINE_QTY, n);
}

export function normalizeSearchText(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ")
    .trim();
}

export function matchesSearchQuery(item, query) {
  const q = normalizeSearchText(query);
  if (!q) return true;
  const aliases = Array.isArray(item?.aliases) ? item.aliases.join(" ") : "";
  const hay = normalizeSearchText(
    `${item?.name || ""} ${item?.description || ""} ${item?.subcategory || ""} ${aliases}`
  );
  return hay.includes(q);
}

export function getThumbPhotoPath(photoPath) {
  if (typeof photoPath !== "string" || !photoPath) return "";
  if (photoPath.includes("/assets/photos/thumbs/")) return photoPath;
  return photoPath.replace("/assets/photos/", "/assets/photos/thumbs/");
}

export function createEmptyCart(payment = "card") {
  return {
    lines: [],
    payment: payment === "cash" ? "cash" : "card"
  };
}

export function formatRub(amount) {
  const rounded = Math.round(Number(amount) || 0);
  const str = String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return (rounded < 0 ? "−" : "") + str + "\u00A0₽";
}

export function formatDeltaRub(delta) {
  const sign = delta > 0 ? "+" : delta < 0 ? "−" : "";
  const abs = Math.abs(Math.round(delta));
  const str = String(abs).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return `${sign}${str}\u00A0₽`;
}

export function formatSetFlavorsSummary(flavors) {
  if (!Array.isArray(flavors) || flavors.length !== 5) {
    throw new Error("Набор настоек должен содержать ровно 5 вкусов");
  }
  const counts = new Map();
  for (const raw of flavors) {
    const label = String(raw || "").trim();
    if (!label) throw new Error("Пустой вкус в наборе настоек");
    counts.set(label, (counts.get(label) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => (count > 1 ? `${name} ×${count}` : name))
    .join(", ");
}

export function makeLineKey(line) {
  const setPart = Array.isArray(line.setFlavors) && line.setFlavors.length
    ? [...line.setFlavors].sort().join("|")
    : "";
  return [
    line.itemId,
    line.variantId || "std",
    line.style || "",
    line.flavor || "",
    line.ice || "",
    setPart
  ].join("::");
}

export function resolveVariant(item, variantId) {
  if (!item || !Array.isArray(item.variants) || item.variants.length === 0) {
    throw new Error(`Позиция без вариантов цены: ${item?.id}`);
  }
  if (!variantId) return item.variants[0];
  return item.variants.find((v) => v.id === variantId) || item.variants[0];
}

export function addLine(cart, item, options = {}) {
  const variant = resolveVariant(item, options.variantId);
  const qtyToAdd = Math.max(1, clampQty(options.qty ?? 1));
  const style = options.style ?? (Array.isArray(item.styles) && item.styles.length ? item.styles[0] : "");
  const flavor = options.flavor ?? (Array.isArray(item.flavors) && item.flavors.length ? item.flavors[0] : "");
  const ice = options.ice ?? (Array.isArray(item.iceOptions) && item.iceOptions.length ? item.iceOptions[0] : "");
  const setFlavors = Array.isArray(options.setFlavors) ? [...options.setFlavors] : null;

  if (item.isTinctureSet && (!setFlavors || setFlavors.length !== 5)) {
    throw new Error("Для набора настоек нужно выбрать 5 вкусов");
  }

  const candidate = {
    itemId: item.id,
    name: item.name,
    variantId: variant.id,
    variantLabel: variant.label,
    volume: variant.volume,
    unitPrice: variant.price,
    style,
    flavor,
    ice,
    setFlavors,
    qty: qtyToAdd
  };
  const key = makeLineKey(candidate);
  const existingIdx = cart.lines.findIndex((l) => makeLineKey(l) === key);

  const nextLines = cart.lines.map((l) => ({ ...l }));
  if (existingIdx >= 0) {
    nextLines[existingIdx].qty = Math.min(MAX_LINE_QTY, nextLines[existingIdx].qty + qtyToAdd);
  } else {
    nextLines.push(candidate);
  }
  return { ...cart, lines: nextLines };
}

export function updateLineQty(cart, lineKey, nextQty) {
  const qty = clampQty(nextQty);
  if (qty <= 0) return removeLine(cart, lineKey);
  return {
    ...cart,
    lines: cart.lines.map((l) => (makeLineKey(l) === lineKey ? { ...l, qty } : { ...l }))
  };
}

export function removeLine(cart, lineKey) {
  return {
    ...cart,
    lines: cart.lines.filter((l) => makeLineKey(l) !== lineKey)
  };
}

export function setLineIce(cart, lineKey, nextIce) {
  const target = cart.lines.find((l) => makeLineKey(l) === lineKey);
  if (!target) return cart;

  const updated = { ...target, ice: nextIce };
  const newKey = makeLineKey(updated);
  const remaining = cart.lines.filter((l) => makeLineKey(l) !== lineKey);
  const mergeTarget = remaining.find((l) => makeLineKey(l) === newKey);

  if (mergeTarget) {
    return {
      ...cart,
      lines: remaining.map((l) =>
        makeLineKey(l) === newKey
          ? { ...l, qty: Math.min(MAX_LINE_QTY, l.qty + target.qty) }
          : { ...l }
      )
    };
  }

  return {
    ...cart,
    lines: cart.lines.map((l) => (makeLineKey(l) === lineKey ? updated : { ...l }))
  };
}

export function getCartTotals(cart) {
  let totalPrice = 0;
  let totalQty = 0;
  for (const l of cart.lines) {
    totalPrice += l.unitPrice * l.qty;
    totalQty += l.qty;
  }
  return {
    lineCount: cart.lines.length,
    totalQty,
    totalPrice
  };
}

export function formatLineModifiers(line) {
  const parts = [];
  if (line.volume && !line.setFlavors) parts.push(line.volume);
  if (line.style) parts.push(line.style);
  if (line.flavor) parts.push(line.flavor);
  if (line.setFlavors) parts.push(`5×50 мл: ${formatSetFlavorsSummary(line.setFlavors)}`);
  if (line.ice) parts.push(line.ice);
  return parts.join(" · ");
}

function stripTincturePrefix(name) {
  return name.replace(/^Настойка\s+/i, "").trim();
}

function getCartItemIds(cart) {
  return new Set(cart.lines.map((l) => l.itemId));
}

function addDraftBeerUpsells(upsells, cart, itemsById) {
  for (const line of cart.lines) {
    const item = itemsById[line.itemId];
    if (!item?.isDraftBeer || line.variantId !== "300") continue;
    const v300 = resolveVariant(item, "300");
    const v500 = resolveVariant(item, "500");
    const perUnitDelta = v500.price - v300.price;
    const delta = perUnitDelta * line.qty;
    upsells.push({
      id: `beer_500_${item.id}`,
      priority: 100,
      type: "beer_upgrade",
      lineKey: makeLineKey(line),
      itemId: item.id,
      perUnitDelta,
      delta,
      badge: formatDeltaRub(delta),
      title: `Увеличить «${item.name}» до 500 мл`,
      subtitle:
        line.qty > 1
          ? `+${perUnitDelta}\u00A0₽ за бокал · больше на 200 мл в каждом`
          : `Всего +${perUnitDelta}\u00A0₽ за +200 мл пива`,
      ctaLabel: "Взять 500 мл"
    });
  }
}

function addAuthorTinctureUpsells(upsells, cart, itemsById) {
  const authorLines = cart.lines.filter((l) => itemsById[l.itemId]?.isAuthorTincture);
  const totalAuthorSingles = authorLines.reduce((sum, l) => sum + l.qty, 0);
  if (totalAuthorSingles < 3) return;

  const setItem = itemsById.tinct_set_5;
  if (!setItem) return;
  const setPrice = setItem.variants[0].price;

  const pickedFlavors = [];
  for (const line of authorLines) {
    const flavorName = stripTincturePrefix(line.name);
    for (let i = 0; i < line.qty; i += 1) {
      pickedFlavors.push(flavorName);
    }
  }

  if (totalAuthorSingles >= 5) {
    const bundle5 = pickedFlavors.slice(0, 5);
    const delta = setPrice - 5 * 280; // -150 ₽
    upsells.push({
      id: "tincture_bundle_5",
      priority: 110,
      type: "tincture_set_bundle",
      delta,
      bundleFlavors: bundle5,
      badge: formatDeltaRub(delta),
      title: "Объединить 5 настоек в набор",
      subtitle: "5 авторских настоек набором стоят 1\u00A0250\u00A0₽ вместо 1\u00A0400\u00A0₽",
      ctaLabel: "Сэкономить 150\u00A0₽"
    });
    return;
  }

  const missingCount = 5 - totalAuthorSingles;
  const delta = setPrice - totalAuthorSingles * 280;
  upsells.push({
    id: `tincture_upgrade_${totalAuthorSingles}`,
    priority: 95,
    type: "tincture_set_upgrade",
    delta,
    prefillFlavors: pickedFlavors,
    badge: formatDeltaRub(delta),
    title:
      missingCount === 1
        ? "Добавить 5-ю настойку в набор"
        : "Добрать до набора из 5 настоек",
    subtitle:
      missingCount === 1
        ? `5-я авторская настойка выйдет всего за ${formatRub(delta)} (выгода 150\u00A0₽)`
        : `Ещё 2 вкуса за ${formatRub(delta)} — выгоднее поштучной цены`,
    ctaLabel: "Выбрать вкусы"
  });
}

function addWineBottleUpsells(upsells, cart, itemsById) {
  for (const line of cart.lines) {
    const item = itemsById[line.itemId];
    if (item?.category !== "wine" || line.variantId !== "glass" || line.qty < 3 || line.qty > 5) continue;
    const bottle = item.variants.find((v) => v.id === "bottle");
    if (!bottle) continue;
    const currentCost = line.unitPrice * line.qty;
    const delta = bottle.price - currentCost;
    if (delta > bottle.price * 0.45) continue;

    upsells.push({
      id: `wine_bottle_${item.id}_${line.style || "std"}`,
      priority: 92,
      type: "wine_bottle",
      lineKey: makeLineKey(line),
      itemId: item.id,
      style: line.style,
      delta,
      badge: formatDeltaRub(delta),
      title: `Взять «${item.name}» бутылкой (750 мл)`,
      subtitle: `5 бокалов вместо ${line.qty} за ${formatRub(bottle.price)} (${delta >= 0 ? `доплата ${formatRub(delta)}` : `выгода ${formatRub(Math.abs(delta))}`})`,
      ctaLabel: "Заменить на бутылку"
    });
  }
}

function addCarafeUpsells(upsells, cart, itemsById) {
  for (const line of cart.lines) {
    const item = itemsById[line.itemId];
    if (!item) continue;
    if (item.upsellGroup === "lemonade" && line.variantId === "400" && line.qty >= 1 && line.qty <= 2) {
      const carafe = resolveVariant(item, "1000");
      const currentCost = line.unitPrice * line.qty;
      const delta = carafe.price - currentCost;
      upsells.push({
        id: `carafe_${item.id}_${line.flavor || "std"}`,
        priority: 82,
        type: "carafe_upgrade",
        lineKey: makeLineKey(line),
        itemId: item.id,
        flavor: line.flavor,
        delta,
        badge: formatDeltaRub(delta),
        title: `Лимонад (${line.flavor || "вкус"}) в графине 1 л`,
        subtitle: `2,5 порции по объёму за ${formatRub(carafe.price)}`,
        ctaLabel: "Взять графин 1 л"
      });
    } else if (item.upsellGroup === "juice_mors" && line.variantId === "200" && line.qty >= 2 && line.qty <= 5) {
      const carafe = resolveVariant(item, "1000");
      const currentCost = line.unitPrice * line.qty;
      const delta = carafe.price - currentCost;
      upsells.push({
        id: `carafe_${item.id}_${line.flavor || "std"}`,
        priority: 80,
        type: "carafe_upgrade",
        lineKey: makeLineKey(line),
        itemId: item.id,
        flavor: line.flavor,
        delta,
        badge: formatDeltaRub(delta),
        title: `${item.name}${line.flavor ? ` (${line.flavor})` : ""} в графине 1 л`,
        subtitle: `5 стаканов по 200 мл за ${formatRub(carafe.price)}`,
        ctaLabel: "Взять графин 1 л"
      });
    }
  }
}

function addAddonAndMixerUpsells(upsells, cart, itemsById) {
  const presentIds = getCartItemIds(cart);
  const groups = new Set(cart.lines.map((l) => itemsById[l.itemId]?.upsellGroup).filter(Boolean));

  const wantsLemon =
    groups.has("spirit_citrus") ||
    groups.has("spirit_vodka") ||
    groups.has("spirit_cola") ||
    groups.has("spirit_tonic") ||
    groups.has("tea") ||
    groups.has("water");

  if (wantsLemon && !presentIds.has("addon_lemon") && itemsById.addon_lemon) {
    const lemonPrice = itemsById.addon_lemon.variants[0].price;
    upsells.push({
      id: "addon_lemon_rec",
      priority: groups.has("spirit_citrus") ? 76 : 64,
      type: "add_item",
      addItemId: "addon_lemon",
      delta: lemonPrice,
      badge: formatDeltaRub(lemonPrice),
      title: "Добавить нарезку лимона",
      subtitle: "Свежие дольки лимона отдельно к напитку",
      ctaLabel: "Добавить"
    });
  }

  if (groups.has("spirit_cola") && !presentIds.has("soft_cola") && itemsById.soft_cola) {
    const price = itemsById.soft_cola.variants[0].price;
    upsells.push({
      id: "mixer_cola_rec",
      priority: 72,
      type: "add_item",
      addItemId: "soft_cola",
      delta: price,
      badge: formatDeltaRub(price),
      title: "Добавить Кока-колу 330 мл",
      subtitle: "Классический миксер к виски или рому",
      ctaLabel: "Добавить"
    });
  }

  if (groups.has("spirit_tonic") && !presentIds.has("soft_tonic") && itemsById.soft_tonic) {
    const price = itemsById.soft_tonic.variants[0].price;
    upsells.push({
      id: "mixer_tonic_rec",
      priority: 70,
      type: "add_item",
      addItemId: "soft_tonic",
      delta: price,
      badge: formatDeltaRub(price),
      title: "Добавить Тоник 330 мл",
      subtitle: "К джину, биттеру или вермуту",
      ctaLabel: "Добавить"
    });
  }

  if (groups.has("spirit_vodka") && !presentIds.has("soft_adrenaline") && itemsById.soft_adrenaline) {
    const price = itemsById.soft_adrenaline.variants[0].price;
    upsells.push({
      id: "mixer_adrenaline_rec",
      priority: 62,
      type: "add_item",
      addItemId: "soft_adrenaline",
      delta: price,
      badge: formatDeltaRub(price),
      title: "Добавить Адреналин",
      subtitle: "Энергетик к водке",
      ctaLabel: "Добавить"
    });
  }

  if (groups.has("coffee") && !presentIds.has("addon_syrup") && itemsById.addon_syrup) {
    const price = itemsById.addon_syrup.variants[0].price;
    upsells.push({
      id: "addon_syrup_rec",
      priority: 60,
      type: "add_item",
      addItemId: "addon_syrup",
      delta: price,
      badge: formatDeltaRub(price),
      title: "Добавить сироп в кофе",
      subtitle: "Дополнительный вкус к кофейному напитку",
      ctaLabel: "Добавить"
    });
  }

  if (groups.has("tea") && !presentIds.has("addon_honey") && itemsById.addon_honey) {
    const price = itemsById.addon_honey.variants[0].price;
    upsells.push({
      id: "addon_honey_rec",
      priority: 58,
      type: "add_item",
      addItemId: "addon_honey",
      delta: price,
      badge: formatDeltaRub(price),
      title: "Добавить мёд к чаю",
      subtitle: "Натуральный мёд в розетке к чайнику",
      ctaLabel: "Добавить"
    });
  }
}

function addCompanyShotUpsells(upsells, cart, itemsById) {
  const presentIds = getCartItemIds(cart);
  const cocktailQty = cart.lines
    .filter((l) => itemsById[l.itemId]?.category === "cocktails" && !l.itemId.startsWith("shots_"))
    .reduce((sum, l) => sum + l.qty, 0);

  if (cocktailQty === 0) return;

  const hasSet =
    presentIds.has("tinct_set_5") ||
    presentIds.has("shots_hiroshima") ||
    presentIds.has("shots_nagasaki");

  if (cocktailQty >= 2 && !hasSet && itemsById.shots_nagasaki) {
    const price = itemsById.shots_nagasaki.variants[0].price;
    upsells.push({
      id: "company_shots_nagasaki",
      priority: 54,
      type: "add_item",
      addItemId: "shots_nagasaki",
      delta: price,
      badge: formatDeltaRub(price),
      title: "Добавить сет «Шоты Нагасаки» (5 шт.)",
      subtitle: "Текила, дынный ликёр и лимон для компании",
      ctaLabel: "Добавить сет"
    });
  } else if (cocktailQty === 1 && !hasSet && !presentIds.has("tinct_citrus") && itemsById.tinct_citrus) {
    const price = itemsById.tinct_citrus.variants[0].price;
    upsells.push({
      id: "cocktail_author_tincture",
      priority: 48,
      type: "add_item",
      addItemId: "tinct_citrus",
      delta: price,
      badge: formatDeltaRub(price),
      title: "Попробовать авторскую настойку Цитрус",
      subtitle: "Фирменный шот 50 мл из нашей барной лаборатории",
      ctaLabel: "Добавить"
    });
  }
}

export function computeUpsells(cart, itemsById, dismissedIds = new Set(), maxResults = 2) {
  if (!cart || cart.lines.length === 0) return [];
  const candidates = [];
  addDraftBeerUpsells(candidates, cart, itemsById);
  addAuthorTinctureUpsells(candidates, cart, itemsById);
  addWineBottleUpsells(candidates, cart, itemsById);
  addCarafeUpsells(candidates, cart, itemsById);
  addAddonAndMixerUpsells(candidates, cart, itemsById);
  addCompanyShotUpsells(candidates, cart, itemsById);

  return candidates
    .filter((u) => !dismissedIds.has(u.id))
    .sort((a, b) => b.priority - a.priority)
    .slice(0, maxResults);
}

export function applyUpsell(cart, upsell, itemsById) {
  if (!upsell) return { cart, needsSetPicker: false };

  if (upsell.type === "beer_upgrade") {
    const line = cart.lines.find((l) => makeLineKey(l) === upsell.lineKey);
    const item = itemsById[upsell.itemId];
    if (!line || !item) return { cart, needsSetPicker: false };
    let next = removeLine(cart, upsell.lineKey);
    next = addLine(next, item, { variantId: "500", qty: line.qty });
    return { cart: next, needsSetPicker: false };
  }

  if (upsell.type === "wine_bottle") {
    const line = cart.lines.find((l) => makeLineKey(l) === upsell.lineKey);
    const item = itemsById[upsell.itemId];
    if (!line || !item) return { cart, needsSetPicker: false };
    let next = removeLine(cart, upsell.lineKey);
    next = addLine(next, item, { variantId: "bottle", style: line.style, qty: 1 });
    return { cart: next, needsSetPicker: false };
  }

  if (upsell.type === "carafe_upgrade") {
    const line = cart.lines.find((l) => makeLineKey(l) === upsell.lineKey);
    const item = itemsById[upsell.itemId];
    if (!line || !item) return { cart, needsSetPicker: false };
    let next = removeLine(cart, upsell.lineKey);
    next = addLine(next, item, {
      variantId: "1000",
      flavor: line.flavor,
      qty: 1
    });
    return { cart: next, needsSetPicker: false };
  }

  if (upsell.type === "tincture_set_upgrade") {
    return {
      cart,
      needsSetPicker: true,
      prefillFlavors: upsell.prefillFlavors || []
    };
  }

  if (upsell.type === "tincture_set_bundle") {
    let toRemove = 5;
    const nextLines = [];
    for (const line of cart.lines) {
      const item = itemsById[line.itemId];
      if (item?.isAuthorTincture && toRemove > 0) {
        const take = Math.min(line.qty, toRemove);
        toRemove -= take;
        if (line.qty - take > 0) {
          nextLines.push({ ...line, qty: line.qty - take });
        }
      } else {
        nextLines.push({ ...line });
      }
    }
    const baseCart = { ...cart, lines: nextLines };
    const next = addLine(baseCart, itemsById.tinct_set_5, {
      setFlavors: upsell.bundleFlavors,
      qty: 1
    });
    return { cart: next, needsSetPicker: false };
  }

  if (upsell.type === "add_item") {
    const item = itemsById[upsell.addItemId];
    if (!item) return { cart, needsSetPicker: false };
    return { cart: addLine(cart, item, { qty: 1 }), needsSetPicker: false };
  }

  return { cart, needsSetPicker: false };
}

export function replaceSinglesWithTinctureSet(cart, itemsById, setFlavors) {
  const nextLines = cart.lines.filter((l) => !itemsById[l.itemId]?.isAuthorTincture);
  return addLine({ ...cart, lines: nextLines }, itemsById.tinct_set_5, {
    setFlavors,
    qty: 1
  });
}

export function getReceiptDensity(lineCount) {
  if (lineCount <= 3) return "xl";
  if (lineCount <= 6) return "lg";
  if (lineCount <= 9) return "md";
  if (lineCount <= 13) return "sm";
  return "xs";
}

export function serializeOrder(cart) {
  return JSON.stringify({
    v: 1,
    savedAt: Date.now(),
    payment: cart.payment,
    lines: cart.lines.map((l) => ({
      itemId: l.itemId,
      variantId: l.variantId,
      style: l.style || "",
      flavor: l.flavor || "",
      ice: l.ice || "",
      setFlavors: l.setFlavors || null,
      qty: l.qty
    }))
  });
}

export function deserializeOrder(raw, itemsById, options = {}) {
  const { maxAgeMs = DEFAULT_CART_TTL_MS, now = Date.now() } = options;
  let parsed;
  try {
    parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
  } catch {
    return null;
  }
  if (!parsed || !Array.isArray(parsed.lines)) return null;

  if (maxAgeMs != null) {
    const savedAt = Number(parsed.savedAt);
    if (!Number.isFinite(savedAt) || now - savedAt > maxAgeMs) {
      return null;
    }
  }

  let cart = createEmptyCart(parsed.payment);
  for (const entry of parsed.lines) {
    if (!entry || typeof entry !== "object") continue;
    const item = itemsById[entry.itemId];
    if (!item) continue;
    const qty = clampQty(entry.qty);
    if (qty <= 0) continue;
    try {
      cart = addLine(cart, item, {
        variantId: entry.variantId,
        style: entry.style,
        flavor: entry.flavor,
        ice: entry.ice,
        setFlavors: entry.setFlavors,
        qty
      });
    } catch {
      // Пропускаем только повреждённую строку, сохраняя остальной заказ
    }
  }
  return cart.lines.length > 0 ? cart : null;
}
