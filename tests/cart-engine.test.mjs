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
  createEmptyCart,
  makeLineKey,
  addLine,
  updateLineQty,
  removeLine,
  setLineIce,
  getCartTotals,
  formatRub,
  formatSetFlavorsSummary,
  computeUpsells,
  applyUpsell,
  getReceiptDensity,
  serializeOrder,
  deserializeOrder
} from "../js/cart-engine.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const guestMenuRoot = path.resolve(__dirname, "..");

test("catalog_has_all_133_items_with_restored_homemade_tinctures_and_133_unique_webp_photos", () => {
  assert.equal(MENU_META.barName, "Kitch");
  assert.equal(AUTHOR_TINCTURE_FLAVORS.length, 16);
  assert.equal(MENU_ITEMS.length, 133);

  const byCat = {};
  const ids = new Set();
  const photoPaths = new Set();
  let bottlePhotos = 0;
  let drinkPhotos = 0;
  const missingFiles = [];

  for (const item of MENU_ITEMS) {
    assert.equal(ids.has(item.id), false, `Duplicate id: ${item.id}`);
    ids.add(item.id);

    assert.equal(typeof item.photo, "string", `Expected non-null photo path on ${item.id}`);
    assert.equal(photoPaths.has(item.photo), false, `Duplicate photo path: ${item.photo}`);
    photoPaths.add(item.photo);

    if (item.photo === `./assets/photos/bottles/${item.id}.webp`) {
      bottlePhotos += 1;
    } else if (item.photo === `./assets/photos/drinks/${item.id}.webp`) {
      drinkPhotos += 1;
    } else {
      assert.fail(`Unexpected photo path on ${item.id}: ${item.photo}`);
    }

    const diskPath = path.join(guestMenuRoot, item.photo.slice(2));
    if (!fs.existsSync(diskPath)) {
      missingFiles.push(item.photo);
    }

    assert.ok(item.variants.length >= 1, `Expected variants on ${item.id}`);
    for (const v of item.variants) {
      assert.equal(Number.isInteger(v.price) && v.price > 0, true, `Invalid price on ${item.id}`);
    }
    byCat[item.category] = (byCat[item.category] || 0) + 1;
  }

  assert.equal(bottlePhotos, 49);
  assert.equal(drinkPhotos, 84);
  assert.equal(bottlePhotos + drinkPhotos, 133);

  assert.equal(byCat.cocktails, 28);
  assert.equal(byCat.tinctures, 23);
  assert.equal(byCat.beer, 6);
  assert.equal(byCat.wine, 12);
  assert.equal(byCat.spirits, 28);
  assert.equal(byCat.non_alc, 10);
  assert.equal(byCat.hot, 26);

  // 3 restored homemade tinctures with exact printed prices
  assert.equal(ITEMS_BY_ID.sp_tinct_lemon.variants[0].price, 360);
  assert.equal(ITEMS_BY_ID.sp_tinct_lecho.variants[0].price, 340);
  assert.equal(ITEMS_BY_ID.sp_tinct_honey.variants[0].price, 340);

  // Spot check printed menu prices
  assert.equal(ITEMS_BY_ID.izi.variants[0].price, 690);
  assert.equal(ITEMS_BY_ID.long_island.variants[0].price, 880);
  assert.equal(ITEMS_BY_ID.shots_hiroshima.variants[0].price, 1900);
  assert.equal(ITEMS_BY_ID.shots_nagasaki.variants[0].price, 1600);
  assert.equal(ITEMS_BY_ID.tinct_set_5.variants[0].price, 1250);
  assert.deepEqual(
    ITEMS_BY_ID.beer_stella.variants.map((v) => v.price),
    [460, 480]
  );
  assert.deepEqual(
    ITEMS_BY_ID.wine_bourgeois.variants.map((v) => v.price),
    [410, 1700]
  );

  // Categories & Classic mood filter checks
  assert.equal(CATEGORIES.length, 8);
  assert.equal(CATEGORIES[0].id, "cocktails");
  assert.equal(MOOD_FILTERS.some((m) => m.id === "classic"), true);
  const classicCocktails = MENU_ITEMS.filter(
    (it) => it.category === "cocktails" && it.tags.includes("classic")
  );
  assert.equal(classicCocktails.length, 18);

  // All 133 photo files must exist on disk
  assert.deepEqual(
    missingFiles,
    [],
    `Missing ${missingFiles.length} photo files on disk: ${missingFiles.slice(0, 10).join(", ")}`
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

test("zero_external_network_requests_and_valid_svg_icon_exports", () => {
  const filesToCheck = [];
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "tests") walk(full);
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
