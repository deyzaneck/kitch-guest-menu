import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  MENU_META,
  CATEGORIES,
  MOOD_FILTERS,
  AUTHOR_TINCTURE_FLAVORS,
  MENU_ITEMS,
  ITEMS_BY_ID
} from "../js/menu-data.js";
import { ICONS, icon } from "../js/icons.js";
import {
  MAX_LINE_QTY,
  DEFAULT_CART_TTL_MS,
  createEmptyCart,
  makeLineKey,
  addLine,
  updateLineQty,
  removeLine,
  setLineIce,
  getCartTotals,
  formatRub,
  formatSetFlavorsSummary,
  normalizeSearchText,
  matchesSearchQuery,
  getThumbPhotoPath,
  computeUpsells,
  applyUpsell,
  getReceiptDensity,
  serializeOrder,
  deserializeOrder
} from "../js/cart-engine.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const guestMenuRoot = path.resolve(__dirname, "..");

test("catalog_invariants_unique_ids_valid_prices_and_photos_with_thumbs", () => {
  assert.equal(MENU_META.barName, "Kitch");
  assert.ok(AUTHOR_TINCTURE_FLAVORS.length > 0);
  assert.ok(MENU_ITEMS.length > 0);

  const validCategoryIds = new Set(CATEGORIES.filter((c) => c.id !== "all").map((c) => c.id));
  const byCat = {};
  const ids = new Set();
  const photoPaths = new Set();
  const missingPhotos = [];
  const missingThumbs = [];

  for (const item of MENU_ITEMS) {
    assert.equal(ids.has(item.id), false, `Duplicate id: ${item.id}`);
    ids.add(item.id);
    assert.equal(validCategoryIds.has(item.category), true, `Unknown category on ${item.id}: ${item.category}`);
    assert.equal(typeof item.name === "string" && item.name.trim().length > 0, true, `Empty name on ${item.id}`);

    assert.equal(typeof item.photo, "string", `Expected non-null photo path on ${item.id}`);
    assert.equal(photoPaths.has(item.photo), false, `Duplicate photo path: ${item.photo}`);
    photoPaths.add(item.photo);

    const isExpectedPhotoPath =
      item.photo === `./assets/photos/bottles/${item.id}.webp` ||
      item.photo === `./assets/photos/drinks/${item.id}.webp`;
    assert.equal(isExpectedPhotoPath, true, `Unexpected photo path on ${item.id}: ${item.photo}`);

    const diskPath = path.join(guestMenuRoot, item.photo.slice(2));
    if (!fs.existsSync(diskPath)) {
      missingPhotos.push(item.photo);
    }

    const thumbRel = getThumbPhotoPath(item.photo);
    const thumbDiskPath = path.join(guestMenuRoot, thumbRel.slice(2));
    if (!fs.existsSync(thumbDiskPath)) {
      missingThumbs.push(thumbRel);
    }

    if (item.aliases !== undefined) {
      assert.equal(Array.isArray(item.aliases) && item.aliases.length > 0, true, `Invalid aliases on ${item.id}`);
      for (const alias of item.aliases) {
        assert.equal(typeof alias === "string" && alias.trim().length > 0, true, `Empty alias on ${item.id}`);
      }
    }

    if (item.isAuthorTincture) {
      const stripped = item.name.replace(/^Настойка\s+/i, "").trim();
      assert.equal(
        AUTHOR_TINCTURE_FLAVORS.includes(stripped),
        true,
        `Author tincture "${item.name}" missing from AUTHOR_TINCTURE_FLAVORS`
      );
    }

    assert.ok(Array.isArray(item.variants) && item.variants.length >= 1, `Expected variants on ${item.id}`);
    for (const v of item.variants) {
      assert.equal(Number.isInteger(v.price) && v.price > 0, true, `Invalid price on ${item.id}`);
    }
    byCat[item.category] = (byCat[item.category] || 0) + 1;
  }

  for (const catId of validCategoryIds) {
    assert.ok((byCat[catId] || 0) > 0, `Category ${catId} must have at least one item`);
  }

  assert.equal(CATEGORIES.some((c) => c.id === "all"), true);
  assert.equal(MOOD_FILTERS.some((m) => m.id === "classic"), true);
  assert.ok(
    MENU_ITEMS.some((it) => it.category === "cocktails" && it.tags.includes("classic")),
    "Expected at least one classic cocktail"
  );

  // Key structural items required by upsell engine
  assert.ok(ITEMS_BY_ID.tinct_set_5?.isTinctureSet);
  assert.ok(ITEMS_BY_ID.beer_stella?.isDraftBeer);
  assert.ok(ITEMS_BY_ID.wine_bourgeois?.variants.some((v) => v.id === "bottle"));

  assert.deepEqual(
    missingPhotos,
    [],
    `Missing ${missingPhotos.length} photo files on disk: ${missingPhotos.slice(0, 10).join(", ")}`
  );
  assert.deepEqual(
    missingThumbs,
    [],
    `Missing ${missingThumbs.length} thumbnail files on disk: ${missingThumbs.slice(0, 10).join(", ")}`
  );
});

test("formatRub_uses_non_breaking_space_and_ruble_sign", () => {
  assert.equal(formatRub(480), "480\u00A0₽");
  assert.equal(formatRub(1250), "1\u00A0250\u00A0₽");
  assert.equal(formatRub(10500), "10\u00A0500\u00A0₽");
});

test("formatSetFlavorsSummary_aggregates_repeated_flavors_and_validates_5", () => {
  assert.equal(
    formatSetFlavorsSummary(["Малина", "Малина", "Цитрус", "Кофе", "Милка"]),
    "Малина ×2, Цитрус, Кофе, Милка"
  );
  assert.throws(() => formatSetFlavorsSummary(["Малина", "Цитрус"]));
});

test("cart_merges_matching_modifiers_and_keeps_distinct_modifiers_separate", () => {
  let cart = createEmptyCart();
  cart = addLine(cart, ITEMS_BY_ID.wine_bourgeois, {
    variantId: "glass",
    style: "Брют",
    qty: 2
  });
  cart = addLine(cart, ITEMS_BY_ID.wine_bourgeois, {
    variantId: "glass",
    style: "Брют",
    qty: 1
  });
  cart = addLine(cart, ITEMS_BY_ID.wine_bourgeois, {
    variantId: "glass",
    style: "Полусладкое",
    qty: 1
  });

  assert.equal(cart.lines.length, 2);
  assert.equal(cart.lines[0].qty, 3);
  assert.equal(cart.lines[1].qty, 1);

  const totals = getCartTotals(cart);
  assert.equal(totals.totalQty, 4);
  assert.equal(totals.lineCount, 2);
  assert.equal(totals.totalPrice, 4 * 410);

  const key0 = makeLineKey(cart.lines[0]);
  cart = setLineIce(cart, key0, "Безо льда");
  assert.equal(cart.lines[0].ice, "Безо льда");

  cart = updateLineQty(cart, makeLineKey(cart.lines[0]), 1);
  assert.equal(cart.lines[0].qty, 1);

  cart = removeLine(cart, makeLineKey(cart.lines[1]));
  assert.equal(cart.lines.length, 1);
});

test("upsell_draft_beer_300_to_500_shows_exact_delta_and_swaps_preserving_qty", () => {
  let cart = createEmptyCart();
  cart = addLine(cart, ITEMS_BY_ID.beer_stella, { variantId: "300", qty: 2 });

  const upsells = computeUpsells(cart, ITEMS_BY_ID);
  assert.ok(upsells.length >= 1);
  const beerUpsell = upsells.find((u) => u.type === "beer_upgrade");
  assert.ok(beerUpsell);
  assert.equal(beerUpsell.delta, 40); // (480 - 460) * 2
  assert.equal(beerUpsell.perUnitDelta, 20);

  const result = applyUpsell(cart, beerUpsell, ITEMS_BY_ID);
  assert.equal(result.needsSetPicker, false);
  assert.equal(result.cart.lines.length, 1);
  assert.equal(result.cart.lines[0].variantId, "500");
  assert.equal(result.cart.lines[0].qty, 2);
  assert.equal(getCartTotals(result.cart).totalPrice, 960);
});

test("upsell_author_tinctures_3_and_4_offer_set_picker_and_5_plus_bundles_with_savings", () => {
  // 4 single author tinctures -> +130 ₽ for 5th
  let cart4 = createEmptyCart();
  cart4 = addLine(cart4, ITEMS_BY_ID.tinct_citrus, { qty: 2 });
  cart4 = addLine(cart4, ITEMS_BY_ID.tinct_raspberry, { qty: 1 });
  cart4 = addLine(cart4, ITEMS_BY_ID.tinct_salted_caramel, { qty: 1 });

  const upsells4 = computeUpsells(cart4, ITEMS_BY_ID);
  const setUpsell4 = upsells4.find((u) => u.type === "tincture_set_upgrade");
  assert.ok(setUpsell4);
  assert.equal(setUpsell4.delta, 130); // 1250 - 1120
  assert.deepEqual(setUpsell4.prefillFlavors, [
    "Цитрус",
    "Цитрус",
    "Малина",
    "Солёная карамель"
  ]);

  const applied4 = applyUpsell(cart4, setUpsell4, ITEMS_BY_ID);
  assert.equal(applied4.needsSetPicker, true);

  // 6 single author tinctures -> bundle 5 into 1 Set of 5 (-150 ₽), keep 1 single!
  let cart6 = addLine(cart4, ITEMS_BY_ID.tinct_coffee, { qty: 1 });
  cart6 = addLine(cart6, ITEMS_BY_ID.tinct_milka, { qty: 1 });

  const upsells6 = computeUpsells(cart6, ITEMS_BY_ID);
  const bundleUpsell = upsells6.find((u) => u.type === "tincture_set_bundle");
  assert.ok(bundleUpsell);
  assert.equal(bundleUpsell.delta, -150);

  const applied6 = applyUpsell(cart6, bundleUpsell, ITEMS_BY_ID);
  assert.equal(applied6.needsSetPicker, false);
  const setLines = applied6.cart.lines.filter((l) => l.itemId === "tinct_set_5");
  const singleLines = applied6.cart.lines.filter((l) => ITEMS_BY_ID[l.itemId].isAuthorTincture);
  assert.equal(setLines.length, 1);
  assert.equal(setLines[0].qty, 1);
  assert.equal(singleLines.reduce((s, l) => s + l.qty, 0), 1);
  assert.equal(getCartTotals(applied6.cart).totalPrice, 1250 + 280);
});

test("upsell_wine_glasses_to_bottle_for_3_or_4_glasses", () => {
  let cart = createEmptyCart();
  cart = addLine(cart, ITEMS_BY_ID.wine_bourgeois, {
    variantId: "glass",
    style: "Брют",
    qty: 4
  });

  const upsells = computeUpsells(cart, ITEMS_BY_ID);
  const wineUpsell = upsells.find((u) => u.type === "wine_bottle");
  assert.ok(wineUpsell);
  assert.equal(wineUpsell.delta, 60); // 1700 - 1640

  const applied = applyUpsell(cart, wineUpsell, ITEMS_BY_ID);
  assert.equal(applied.cart.lines.length, 1);
  assert.equal(applied.cart.lines[0].variantId, "bottle");
  assert.equal(applied.cart.lines[0].style, "Брют");
  assert.equal(applied.cart.lines[0].qty, 1);
  assert.equal(getCartTotals(applied.cart).totalPrice, 1700);
});

test("upsell_lemonade_400_to_carafe_and_spirit_lemon_and_dismissal_and_cap_2", () => {
  let cart = createEmptyCart();
  cart = addLine(cart, ITEMS_BY_ID.na_lemonade, { variantId: "400", flavor: "Цитрус", qty: 1 });
  cart = addLine(cart, ITEMS_BY_ID.sp_tequila, { style: "Сильвер", qty: 1 });
  cart = addLine(cart, ITEMS_BY_ID.beer_amberweiss, { variantId: "300", qty: 1 });

  const upsells = computeUpsells(cart, ITEMS_BY_ID);
  assert.equal(upsells.length <= 2, true);

  // Dismiss first upsell and check next surfaces
  const dismissed = new Set([upsells[0].id]);
  const nextUpsells = computeUpsells(cart, ITEMS_BY_ID, dismissed);
  assert.equal(nextUpsells.some((u) => u.id === upsells[0].id), false);

  // Tequila alone suggests lemon 100 ₽; if lemon already in cart, never suggest it again
  let tequilaOnly = createEmptyCart();
  tequilaOnly = addLine(tequilaOnly, ITEMS_BY_ID.sp_tequila, { style: "Сильвер", qty: 1 });
  const tUpsells = computeUpsells(tequilaOnly, ITEMS_BY_ID);
  const lemonUpsell = tUpsells.find((u) => u.addItemId === "addon_lemon");
  assert.ok(lemonUpsell);
  assert.equal(lemonUpsell.delta, 100);

  const withLemon = applyUpsell(tequilaOnly, lemonUpsell, ITEMS_BY_ID).cart;
  const afterLemon = computeUpsells(withLemon, ITEMS_BY_ID);
  assert.equal(afterLemon.some((u) => u.addItemId === "addon_lemon"), false);
});

test("receipt_density_tiers_and_order_serialization_roundtrip", () => {
  assert.equal(getReceiptDensity(1), "xl");
  assert.equal(getReceiptDensity(3), "xl");
  assert.equal(getReceiptDensity(5), "lg");
  assert.equal(getReceiptDensity(8), "md");
  assert.equal(getReceiptDensity(11), "sm");
  assert.equal(getReceiptDensity(15), "xs");

  let cart = createEmptyCart();
  cart = addLine(cart, ITEMS_BY_ID.negroni, { qty: 2 });
  cart.payment = "cash";
  const raw = serializeOrder(cart);
  const restored = deserializeOrder(raw, ITEMS_BY_ID);
  assert.equal(restored.payment, "cash");
  assert.equal(restored.lines.length, 1);
  assert.equal(restored.lines[0].qty, 2);
});

test("deserializeOrder_skips_corrupted_lines_clamps_qty_and_enforces_ttl", () => {
  let cart = createEmptyCart("card");
  cart = addLine(cart, ITEMS_BY_ID.negroni, { qty: 2 });
  cart = addLine(cart, ITEMS_BY_ID.tinct_set_5, {
    setFlavors: ["Цитрус", "Малина", "Кофе", "Милка", "Киви"],
    qty: 1
  });

  // 1. One corrupted tincture set (only 1 flavor) must NOT wipe the valid Negroni line
  const broken = JSON.parse(serializeOrder(cart));
  broken.lines[1].setFlavors = ["Цитрус"];
  const partial = deserializeOrder(JSON.stringify(broken), ITEMS_BY_ID);
  assert.ok(partial, "Valid lines should survive a single corrupted entry");
  assert.equal(partial.lines.length, 1);
  assert.equal(partial.lines[0].itemId, "negroni");
  assert.equal(partial.lines[0].qty, 2);

  // 2. Extreme qty must be clamped to MAX_LINE_QTY (20), invalid qty skipped
  const extreme = JSON.parse(serializeOrder(cart));
  extreme.lines[0].qty = 1000000;
  extreme.lines[1].qty = -5;
  const clamped = deserializeOrder(JSON.stringify(extreme), ITEMS_BY_ID);
  assert.equal(clamped.lines.length, 1);
  assert.equal(clamped.lines[0].qty, MAX_LINE_QTY);
  assert.equal(MAX_LINE_QTY, 20);

  // Also clamp direct addLine / updateLineQty
  let overCart = addLine(createEmptyCart(), ITEMS_BY_ID.negroni, { qty: 999 });
  assert.equal(overCart.lines[0].qty, MAX_LINE_QTY);
  overCart = updateLineQty(overCart, makeLineKey(overCart.lines[0]), 500);
  assert.equal(overCart.lines[0].qty, MAX_LINE_QTY);

  // 3. Stale cart older than TTL expires; explicit maxAgeMs: null still restores (for repeat order)
  const stale = JSON.parse(serializeOrder(cart));
  stale.savedAt = Date.now() - DEFAULT_CART_TTL_MS - 60_000;
  assert.equal(deserializeOrder(JSON.stringify(stale), ITEMS_BY_ID), null);

  const restoredOld = deserializeOrder(JSON.stringify(stale), ITEMS_BY_ID, { maxAgeMs: null });
  assert.ok(restoredOld);
  assert.equal(restoredOld.lines.length, 2);
});

test("search_normalizes_yo_to_e_and_matches_cyrillic_and_latin_aliases", () => {
  assert.equal(normalizeSearchText("  Мёд   Липовый "), "мед липовый");
  assert.equal(matchesSearchQuery(ITEMS_BY_ID.addon_honey, "мед"), true);
  assert.equal(matchesSearchQuery(ITEMS_BY_ID.addon_honey, "МЁД"), true);
  assert.equal(matchesSearchQuery(ITEMS_BY_ID.beer_cherry_ale, "вишневый"), true);
  assert.equal(matchesSearchQuery(ITEMS_BY_ID.beer_stella, "стелла"), true);
  assert.equal(matchesSearchQuery(ITEMS_BY_ID.beer_amberweiss, "амбервайс"), true);
  assert.equal(matchesSearchQuery(ITEMS_BY_ID.sp_jagermeister, "jager"), true);
  assert.equal(matchesSearchQuery(ITEMS_BY_ID.aperol_spritz, "aperol"), true);
});

test("getThumbPhotoPath_maps_photos_to_thumbs_directory", () => {
  assert.equal(
    getThumbPhotoPath("./assets/photos/drinks/negroni.webp"),
    "./assets/photos/thumbs/drinks/negroni.webp"
  );
  assert.equal(
    getThumbPhotoPath("./assets/photos/bottles/beer_stella.webp"),
    "./assets/photos/thumbs/bottles/beer_stella.webp"
  );
  assert.equal(getThumbPhotoPath(""), "");
});

test("zero_external_network_requests_and_valid_svg_icon_exports", () => {
  const filesToCheck = [];
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!["tests", "dist", ".git", "docs"].includes(entry.name)) walk(full);
      } else if (/\.(html|css|js|mjs|webmanifest)$/i.test(entry.name)) {
        filesToCheck.push(full);
      }
    }
  }
  walk(guestMenuRoot);

  for (const file of filesToCheck) {
    const content = fs.readFileSync(file, "utf8");
    assert.equal(
      /https?:\/\//i.test(content),
      false,
      `Found external URL in ${file}`
    );
    assert.equal(
      /telegram-web-app\.js/i.test(content),
      false,
      `Found Telegram WebApp script reference in ${file}`
    );
  }

  const requiredIcons = [
    "cocktails", "tinctures", "beer", "wine", "spirits", "non_alc", "hot", "all",
    "search", "close", "flame", "star", "spark", "award", "bolt", "heart",
    "droplet", "users", "leaf", "cart", "chevronRight", "plus", "minus",
    "rotate", "trash", "check", "arrowLeft"
  ];

  for (const key of requiredIcons) {
    assert.equal(typeof ICONS[key], "string", `Missing icon key: ${key}`);
    assert.ok(ICONS[key].length > 0, `Empty SVG markup for icon: ${key}`);
    const rendered = icon(key, 20);
    assert.match(rendered, /^<svg\b[^>]*aria-hidden="true"[^>]*>.*<\/svg>$/s);
    assert.match(rendered, /stroke="currentColor"/);
    assert.match(rendered, /stroke-width="1\.5"/);
  }
});

test("pwa_manifest_has_square_192_and_512_icons_and_sw_splits_shell_and_media_caches", () => {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(guestMenuRoot, "manifest.webmanifest"), "utf8")
  );
  const sizes = new Set(manifest.icons.map((i) => i.sizes));
  assert.equal(sizes.has("192x192"), true, "Manifest must include 192x192 icon");
  assert.equal(sizes.has("512x512"), true, "Manifest must include 512x512 icon");
  for (const ic of manifest.icons) {
    const iconDiskPath = path.join(guestMenuRoot, ic.src.replace(/^\.\//, ""));
    assert.equal(fs.existsSync(iconDiskPath), true, `Missing manifest icon on disk: ${ic.src}`);
  }

  const swSource = fs.readFileSync(path.join(guestMenuRoot, "sw.js"), "utf8");
  assert.match(swSource, /SHELL_CACHE/);
  assert.match(swSource, /MEDIA_CACHE/);
  assert.match(swSource, /event\.waitUntil\(networkPromise\)/);
});

test("build_outputs_clean_dist_without_tests_docs_or_scripts", async () => {
  const { buildDist } = await import("../scripts/build.mjs");
  const { distDir, fileCount } = buildDist();
  assert.ok(fileCount > 200);
  assert.equal(fs.existsSync(path.join(distDir, "index.html")), true);
  assert.equal(fs.existsSync(path.join(distDir, "sw.js")), true);
  assert.equal(fs.existsSync(path.join(distDir, "_headers")), true);
  assert.equal(fs.existsSync(path.join(distDir, "tests")), false);
  assert.equal(fs.existsSync(path.join(distDir, "docs")), false);
  assert.equal(fs.existsSync(path.join(distDir, "scripts")), false);
  assert.equal(fs.existsSync(path.join(distDir, "package.json")), false);
  assert.equal(fs.existsSync(path.join(distDir, "BAR_DRINKS_IMAGE_PROMPTS.md")), false);
});
