/**
 * Каноническое барное меню Kitch (г. Жуковский, ул. Менделеева, 14)
 * Все позиции и цены соответствуют печатному меню бара (включая 3 домашние настойки).
 * Все 133 позиции подключены к студийным WebP-фото: 49 бутылок (./assets/photos/bottles/) и 84 напитка (./assets/photos/drinks/).
 */

export const MENU_META = {
  barName: "Kitch",
  subtitle: "Барное меню",
  address: "г. Жуковский, ул. Менделеева, 14, 2 этаж",
  schedule: "Вс–Чт 15:00–00:00 (лаунж до 01:00) · Пт–Сб 15:00–03:00",
  phone: "+7 (916) 230-11-33"
};

export const CATEGORIES = [
  { id: "cocktails", label: "Коктейли", tileLabel: "Коктейли", icon: "cocktails" },
  { id: "tinctures", label: "Настойки", tileLabel: "Настойки", icon: "tinctures" },
  { id: "beer", label: "Пиво", tileLabel: "Пиво", icon: "beer" },
  { id: "wine", label: "Вино", tileLabel: "Вино", icon: "wine" },
  { id: "spirits", label: "Крепкое", tileLabel: "Крепкое", icon: "spirits" },
  { id: "non_alc", label: "Б/А напитки", tileLabel: "Б/А", icon: "non_alc" },
  { id: "hot", label: "Кофе и чай", tileLabel: "Кофе и чай", icon: "hot" },
  { id: "all", label: "Всё меню", tileLabel: "Всё", icon: "all" }
];

export const MOOD_FILTERS = [
  { id: "hit", label: "Популярное", icon: "flame" },
  { id: "classic", label: "Классика", icon: "star" },
  { id: "signature", label: "Авторские", icon: "spark" },
  { id: "strong", label: "Крепкие", icon: "bolt" },
  { id: "sweet", label: "Сладкие", icon: "heart" },
  { id: "fresh", label: "Освежающие", icon: "droplet" },
  { id: "company", label: "На компанию", icon: "users" },
  { id: "na", label: "Б/А", icon: "leaf" }
];

export const AUTHOR_TINCTURE_FLAVORS = [
  "Гранат / апельсин",
  "Цитрус",
  "Персик",
  "Ананас",
  "Киви",
  "Смородина",
  "Клюква",
  "Малина",
  "Черника / голубика",
  "Клубника",
  "Глинтвейн",
  "Солёная карамель",
  "Кофе",
  "Милка",
  "Барби",
  "Кремовый лимончелло"
];

export const MENU_ITEMS = [
  // ==================== КОКТЕЙЛИ (28) ====================
  // Авторские (8)
  {
    id: "izi",
    category: "cocktails",
    subcategory: "Авторские коктейли",
    name: "Изи",
    description: "Джин, сироп черника/лаванда, анчан, пюре лимона, глиттер, мармелад",
    photo: "./assets/photos/drinks/izi.webp",
    tags: ["hit", "signature", "sweet"],
    variants: [{ id: "std", label: "190 мл", volume: "190 мл", price: 690 }],
    upsellGroup: "cocktail"
  },
  {
    id: "miami_mellow",
    category: "cocktails",
    subcategory: "Авторские коктейли",
    name: "Майами Меллоу",
    description: "Текила, дынный ликёр, пюре лимона, сироп дыня",
    photo: "./assets/photos/drinks/miami_mellow.webp",
    tags: ["signature", "sweet"],
    variants: [{ id: "std", label: "180 мл", volume: "180 мл", price: 570 }],
    upsellGroup: "cocktail"
  },
  {
    id: "mona_lisa",
    category: "cocktails",
    subcategory: "Авторские коктейли",
    name: "Мона Лиза",
    description: "Джин, малиновый сироп, пюре лимона, белок, корица",
    photo: "./assets/photos/drinks/mona_lisa.webp",
    tags: ["signature", "sweet"],
    variants: [{ id: "std", label: "160 мл", volume: "160 мл", price: 570 }],
    upsellGroup: "cocktail"
  },
  {
    id: "venera",
    category: "cocktails",
    subcategory: "Авторские коктейли",
    name: "Венера Милосская",
    description: "Джин, кокосовый ликёр, пюре лимона, сироп персик/кокос",
    photo: "./assets/photos/drinks/venera.webp",
    tags: ["signature", "sweet"],
    variants: [{ id: "std", label: "160 мл", volume: "160 мл", price: 650 }],
    upsellGroup: "cocktail"
  },
  {
    id: "david",
    category: "cocktails",
    subcategory: "Авторские коктейли",
    name: "Давид",
    description: "Егермейстер, пюре лимона, сироп ежевика",
    photo: "./assets/photos/drinks/david.webp",
    tags: ["signature", "strong"],
    variants: [{ id: "std", label: "200 мл", volume: "200 мл", price: 620 }],
    upsellGroup: "cocktail"
  },
  {
    id: "persey",
    category: "cocktails",
    subcategory: "Авторские коктейли",
    name: "Персей Чиллини",
    description: "Текила, пюре лимона, ананасовый сок, сироп яблоко/ананас",
    photo: "./assets/photos/drinks/persey.webp",
    tags: ["signature", "fresh"],
    variants: [{ id: "std", label: "140 мл", volume: "140 мл", price: 650 }],
    upsellGroup: "cocktail"
  },
  {
    id: "aura",
    category: "cocktails",
    subcategory: "Авторские коктейли",
    name: "Аура",
    description: "Ром, блю кюрасао, апельсиновый сок, сироп маракуйя, пюре лимона, белок",
    photo: "./assets/photos/drinks/aura.webp",
    tags: ["signature", "sweet", "fresh"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 570 }],
    upsellGroup: "cocktail"
  },
  {
    id: "flirt",
    category: "cocktails",
    subcategory: "Авторские коктейли",
    name: "Флерт",
    description: "Грушевая водка, грушевый кордиал, игристое",
    photo: "./assets/photos/drinks/flirt.webp",
    tags: ["signature", "fresh", "sweet"],
    variants: [{ id: "std", label: "160 мл", volume: "160 мл", price: 590 }],
    upsellGroup: "cocktail"
  },

  // Классика и спритцы (18)
  {
    id: "pornstar",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Порнстар Мартини",
    description: "Ванильная водка, ликёр маракуйя, пюре маракуйя, пюре лимона, белок, игристое",
    photo: "./assets/photos/drinks/pornstar.webp",
    tags: ["hit", "sweet", "classic"],
    variants: [{ id: "std", label: "160 мл", volume: "160 мл", price: 690 }],
    upsellGroup: "cocktail"
  },
  {
    id: "negroni",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Негрони",
    description: "Кампари, мартини россо, джин",
    photo: "./assets/photos/drinks/negroni.webp",
    tags: ["hit", "strong", "classic"],
    variants: [{ id: "std", label: "140 мл", volume: "140 мл", price: 750 }],
    upsellGroup: "cocktail"
  },
  {
    id: "aperol_spritz",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Апероль Спритц",
    description: "Апероль, игристое, апельсин",
    photo: "./assets/photos/drinks/aperol_spritz.webp",
    tags: ["hit", "fresh", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 850 }],
    upsellGroup: "cocktail"
  },
  {
    id: "campari_spritz",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Кампари Спритц",
    description: "Кампари, игристое, апельсин",
    photo: "./assets/photos/drinks/campari_spritz.webp",
    tags: ["fresh", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 850 }],
    upsellGroup: "cocktail"
  },
  {
    id: "sarti_spritz",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Сарти Спритц",
    description: "Сарти Роза, игристое, апельсин",
    photo: "./assets/photos/drinks/sarti_spritz.webp",
    tags: ["fresh", "sweet", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 850 }],
    upsellGroup: "cocktail"
  },
  {
    id: "fiero_tonic",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Мартини Фиеро Тоник",
    description: "Мартини Фиеро, тоник",
    photo: "./assets/photos/drinks/fiero_tonic.webp",
    tags: ["fresh", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 810 }],
    upsellGroup: "cocktail"
  },
  {
    id: "mojito",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Мохито",
    description: "Ром, мята, лайм, пюре лимона, содовая",
    photo: "./assets/photos/drinks/mojito.webp",
    tags: ["fresh", "classic"],
    variants: [{ id: "std", label: "400 мл", volume: "400 мл", price: 850 }],
    upsellGroup: "cocktail"
  },
  {
    id: "long_island",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Лонг Айленд",
    description: "Водка, трипл сек, текила, ром, джин, кока-кола, лимон",
    photo: "./assets/photos/drinks/long_island.webp",
    tags: ["hit", "strong", "classic"],
    variants: [{ id: "std", label: "400 мл", volume: "400 мл", price: 880 }],
    upsellGroup: "cocktail"
  },
  {
    id: "white_long_island",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Белый Лонг Айленд",
    description: "Водка, трипл сек, текила, ром, джин, игристое, лимон",
    photo: "./assets/photos/drinks/white_long_island.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "400 мл", volume: "400 мл", price: 880 }],
    upsellGroup: "cocktail"
  },
  {
    id: "green_fairy",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Зелёная фея лайт",
    description: "Ром, абсент, водка, ликёр дынный, блю кюрасао, пюре лимона, энергетик",
    photo: "./assets/photos/drinks/green_fairy.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "400 мл", volume: "400 мл", price: 790 }],
    upsellGroup: "cocktail"
  },
  {
    id: "gin_collins",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Джин Коллинз",
    description: "Джин, яблочный сок, пюре персика, клубники, лимона, сублимированная малина",
    photo: "./assets/photos/drinks/gin_collins.webp",
    tags: ["fresh", "sweet", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 570 }],
    upsellGroup: "cocktail"
  },
  {
    id: "whiskey_sour",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Виски сауэр",
    description: "Виски, лимон, сахар, белок",
    photo: "./assets/photos/drinks/whiskey_sour.webp",
    tags: ["hit", "strong", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 570 }],
    iceOptions: ["Со льдом (рокс)", "Безо льда (купе)"],
    upsellGroup: "cocktail"
  },
  {
    id: "whiskey_sour_pf",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Виски сауэр маракуйя",
    description: "Виски, лимон, пюре маракуйя, белок",
    photo: "./assets/photos/drinks/whiskey_sour_pf.webp",
    tags: ["sweet", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 570 }],
    iceOptions: ["Со льдом (рокс)", "Безо льда (купе)"],
    upsellGroup: "cocktail"
  },
  {
    id: "gin_tonic",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Джин тоник",
    description: "Джин, тоник, огурец",
    photo: "./assets/photos/drinks/gin_tonic.webp",
    tags: ["hit", "fresh", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 570 }],
    upsellGroup: "cocktail"
  },
  {
    id: "vodka_energy",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Водка энергетик",
    description: "Водка, энергетик",
    photo: "./assets/photos/drinks/vodka_energy.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 570 }],
    upsellGroup: "cocktail"
  },
  {
    id: "whiskey_cola",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Виски кола",
    description: "Виски, кока-кола",
    photo: "./assets/photos/drinks/whiskey_cola.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 570 }],
    upsellGroup: "cocktail"
  },
  {
    id: "rum_cola",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Ром кола",
    description: "Ром, кока-кола",
    photo: "./assets/photos/drinks/rum_cola.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "250 мл", volume: "250 мл", price: 570 }],
    upsellGroup: "cocktail"
  },
  {
    id: "white_russian",
    category: "cocktails",
    subcategory: "Классика и спритцы",
    name: "Белый русский",
    description: "Водка, кофейный ликёр, сливки",
    photo: "./assets/photos/drinks/white_russian.webp",
    tags: ["sweet", "strong", "classic"],
    variants: [{ id: "std", label: "130 мл", volume: "130 мл", price: 570 }],
    upsellGroup: "cocktail"
  },

  // Сеты шотов (2)
  {
    id: "shots_hiroshima",
    category: "cocktails",
    subcategory: "Сеты шотов (5 шт.)",
    name: "Шоты Хиросима",
    description: "Самбука, бейлиз, абсент · сет 5×50 мл",
    photo: "./assets/photos/drinks/shots_hiroshima.webp",
    tags: ["hit", "strong", "company"],
    variants: [{ id: "std", label: "250 мл (5 шотов)", volume: "250 мл", price: 1900 }]
  },
  {
    id: "shots_nagasaki",
    category: "cocktails",
    subcategory: "Сеты шотов (5 шт.)",
    name: "Шоты Нагасаки",
    description: "Текила, дынный ликёр, пюре лимона · сет 5×50 мл",
    photo: "./assets/photos/drinks/shots_nagasaki.webp",
    tags: ["strong", "company"],
    variants: [{ id: "std", label: "250 мл (5 шотов)", volume: "250 мл", price: 1600 }]
  },

  // ==================== НАСТОЙКИ (23) ====================
  {
    id: "tinct_set_5",
    category: "tinctures",
    subcategory: "Сет на компанию",
    name: "Набор из 5 авторских настоек",
    description: "Выберите любые 5 вкусов по 50 мл (выгода 150 ₽ относительно поштучного заказа)",
    photo: "./assets/photos/drinks/tinct_set_5.webp",
    tags: ["hit", "company"],
    variants: [{ id: "std", label: "5×50 мл", volume: "5×50 мл", price: 1250 }],
    isTinctureSet: true
  },

  // Авторские — Цитрус и тропики (5)
  {
    id: "tinct_pomegranate",
    category: "tinctures",
    subcategory: "Авторские · Цитрус и тропики (50 мл)",
    name: "Настойка Гранат / апельсин",
    description: "Авторская фруктово-цитрусовая настойка",
    photo: "./assets/photos/drinks/tinct_pomegranate.webp",
    tags: ["fresh", "sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_citrus",
    category: "tinctures",
    subcategory: "Авторские · Цитрус и тропики (50 мл)",
    name: "Настойка Цитрус",
    description: "Яркая авторская цитрусовая настойка",
    photo: "./assets/photos/drinks/tinct_citrus.webp",
    tags: ["hit", "fresh"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_peach",
    category: "tinctures",
    subcategory: "Авторские · Цитрус и тропики (50 мл)",
    name: "Настойка Персик",
    description: "Мягкая авторская настойка со спелым персиком",
    photo: "./assets/photos/drinks/tinct_peach.webp",
    tags: ["sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_pineapple",
    category: "tinctures",
    subcategory: "Авторские · Цитрус и тропики (50 мл)",
    name: "Настойка Ананас",
    description: "Тропическая авторская настойка",
    photo: "./assets/photos/drinks/tinct_pineapple.webp",
    tags: ["fresh", "sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_kiwi",
    category: "tinctures",
    subcategory: "Авторские · Цитрус и тропики (50 мл)",
    name: "Настойка Киви",
    description: "Кисло-сладкая авторская настойка на киви",
    photo: "./assets/photos/drinks/tinct_kiwi.webp",
    tags: ["fresh"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },

  // Авторские — Ягоды (5)
  {
    id: "tinct_currant",
    category: "tinctures",
    subcategory: "Авторские · Ягоды (50 мл)",
    name: "Настойка Смородина",
    description: "Насыщенная ягодная настойка из чёрной смородины",
    photo: "./assets/photos/drinks/tinct_currant.webp",
    tags: ["hit", "sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_cranberry",
    category: "tinctures",
    subcategory: "Авторские · Ягоды (50 мл)",
    name: "Настойка Клюква",
    description: "Классическая терпкая клюквенная настойка",
    photo: "./assets/photos/drinks/tinct_cranberry.webp",
    tags: ["fresh", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_raspberry",
    category: "tinctures",
    subcategory: "Авторские · Ягоды (50 мл)",
    name: "Настойка Малина",
    description: "Ароматная сладкая малиновая настойка",
    photo: "./assets/photos/drinks/tinct_raspberry.webp",
    tags: ["hit", "sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_blueberry",
    category: "tinctures",
    subcategory: "Авторские · Ягоды (50 мл)",
    name: "Настойка Черника / голубика",
    description: "Лесная ягодная авторская настойка",
    photo: "./assets/photos/drinks/tinct_blueberry.webp",
    tags: ["sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_strawberry",
    category: "tinctures",
    subcategory: "Авторские · Ягоды (50 мл)",
    name: "Настойка Клубника",
    description: "Сладкая клубничная авторская настойка",
    photo: "./assets/photos/drinks/tinct_strawberry.webp",
    tags: ["sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },

  // Авторские — Десерт и пряности (6)
  {
    id: "tinct_mulled",
    category: "tinctures",
    subcategory: "Авторские · Десерт и пряности (50 мл)",
    name: "Настойка Глинтвейн",
    description: "Пряная авторская настойка со специями",
    photo: "./assets/photos/drinks/tinct_mulled.webp",
    tags: ["strong", "sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_salted_caramel",
    category: "tinctures",
    subcategory: "Авторские · Десерт и пряности (50 мл)",
    name: "Настойка Солёная карамель",
    description: "Сливочно-карамельная десертная настойка",
    photo: "./assets/photos/drinks/tinct_salted_caramel.webp",
    tags: ["hit", "sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_coffee",
    category: "tinctures",
    subcategory: "Авторские · Десерт и пряности (50 мл)",
    name: "Настойка Кофе",
    description: "Бодрящая кофейная авторская настойка",
    photo: "./assets/photos/drinks/tinct_coffee.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_milka",
    category: "tinctures",
    subcategory: "Авторские · Десерт и пряности (50 мл)",
    name: "Настойка Милка",
    description: "Мягкая сливочно-шоколадная настойка",
    photo: "./assets/photos/drinks/tinct_milka.webp",
    tags: ["sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_barbie",
    category: "tinctures",
    subcategory: "Авторские · Десерт и пряности (50 мл)",
    name: "Настойка Барби",
    description: "Яркая десертная розовая настойка",
    photo: "./assets/photos/drinks/tinct_barbie.webp",
    tags: ["sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },
  {
    id: "tinct_limoncello",
    category: "tinctures",
    subcategory: "Авторские · Десерт и пряности (50 мл)",
    name: "Настойка Кремовый лимончелло",
    description: "Нежный цитрусово-сливочный лимончелло",
    photo: "./assets/photos/drinks/tinct_limoncello.webp",
    tags: ["sweet", "fresh"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 280 }],
    isAuthorTincture: true
  },

  // Домашние настойки (3 — возвращены по требованию владельца)
  {
    id: "sp_tinct_lemon",
    category: "tinctures",
    subcategory: "Домашние и гастрономические (50 мл)",
    name: "Домашняя лимонная",
    description: "Фирменная домашняя лимонная настойка",
    photo: "./assets/photos/drinks/sp_tinct_lemon.webp",
    tags: ["fresh", "strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 360 }],
    upsellGroup: "spirit_citrus"
  },
  {
    id: "sp_tinct_lecho",
    category: "tinctures",
    subcategory: "Домашние и гастрономические (50 мл)",
    name: "Лечо по-домашнему",
    description: "Пряная гастрономическая домашняя настойка с перцем и томатом",
    photo: "./assets/photos/drinks/sp_tinct_lecho.webp",
    tags: ["strong", "signature"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 340 }]
  },
  {
    id: "sp_tinct_honey",
    category: "tinctures",
    subcategory: "Домашние и гастрономические (50 мл)",
    name: "Медовая домашняя",
    description: "Тёплая медовая домашняя настойка",
    photo: "./assets/photos/drinks/sp_tinct_honey.webp",
    tags: ["sweet", "strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 340 }],
    upsellGroup: "spirit_citrus"
  },

  // Настойки Гастроном (3)
  {
    id: "sp_gastronom_1",
    category: "tinctures",
    subcategory: "Домашние и гастрономические (50 мл)",
    name: "Гастроном купаж №1 классический",
    description: "Универсальный водочный купаж с солодовыми спиртами",
    photo: "./assets/photos/bottles/sp_gastronom_1.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 470 }]
  },
  {
    id: "sp_gastronom_4",
    category: "tinctures",
    subcategory: "Домашние и гастрономические (50 мл)",
    name: "Гастроном купаж №4 к рыбным блюдам",
    description: "Свежий купаж с цитрусом, кориандром и травами",
    photo: "./assets/photos/bottles/sp_gastronom_4.webp",
    tags: ["strong", "fresh"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 470 }]
  },
  {
    id: "sp_gastronom_7",
    category: "tinctures",
    subcategory: "Домашние и гастрономические (50 мл)",
    name: "Гастроном купаж №7 к мясным блюдам",
    description: "Насыщенный пряный купаж с перцем и специями",
    photo: "./assets/photos/bottles/sp_gastronom_7.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 470 }]
  },

  // ==================== ПИВО (6) ====================
  {
    id: "beer_stella",
    category: "beer",
    subcategory: "Разливное пиво (300 / 500 мл)",
    name: "Stella Artois 5%",
    description: "Бельгийский светлый пилснер с хрустящей свежестью",
    photo: "./assets/photos/bottles/beer_stella.webp",
    tags: ["hit", "fresh", "classic"],
    isDraftBeer: true,
    variants: [
      { id: "300", label: "300 мл", volume: "300 мл", price: 460 },
      { id: "500", label: "500 мл", volume: "500 мл", price: 480 }
    ]
  },
  {
    id: "beer_amberweiss",
    category: "beer",
    subcategory: "Разливное пиво (300 / 500 мл)",
    name: "AmberWeiss 5,3%",
    description: "Пшеничное нефильтрованное пиво с мягким телом",
    photo: "./assets/photos/bottles/beer_amberweiss.webp",
    tags: ["fresh", "classic"],
    isDraftBeer: true,
    variants: [
      { id: "300", label: "300 мл", volume: "300 мл", price: 390 },
      { id: "500", label: "500 мл", volume: "500 мл", price: 420 }
    ]
  },
  {
    id: "beer_khamovniki",
    category: "beer",
    subcategory: "Разливное пиво (300 / 500 мл)",
    name: "Хамовники 4,5%",
    description: "Светлый классический лагер с мягким солодом",
    photo: "./assets/photos/bottles/beer_khamovniki.webp",
    tags: ["fresh", "classic"],
    isDraftBeer: true,
    variants: [
      { id: "300", label: "300 мл", volume: "300 мл", price: 370 },
      { id: "500", label: "500 мл", volume: "500 мл", price: 410 }
    ]
  },
  {
    id: "beer_stella_na",
    category: "beer",
    subcategory: "Бутылочное пиво",
    name: "Stella Artois б/а",
    description: "Бельгийский безалкогольный светлый лагер (0,0%)",
    photo: "./assets/photos/bottles/beer_stella_na.webp",
    tags: ["na", "fresh"],
    variants: [{ id: "std", label: "0,44 л", volume: "0,44 л", price: 450 }]
  },
  {
    id: "beer_pabst",
    category: "beer",
    subcategory: "Бутылочное пиво",
    name: "Пабст Блю Риббон Бест Селект 4,6%",
    description: "Американский светлый питкий лагер",
    photo: "./assets/photos/bottles/beer_pabst.webp",
    tags: ["fresh", "classic"],
    variants: [{ id: "std", label: "0,44 л", volume: "0,44 л", price: 460 }]
  },
  {
    id: "beer_cherry_ale",
    category: "beer",
    subcategory: "Бутылочное пиво",
    name: "Вишнёвый эль 4,5%",
    description: "Фруктовый вишнёвый эль с мягкой кислинкой",
    photo: "./assets/photos/bottles/beer_cherry_ale.webp",
    tags: ["sweet"],
    variants: [{ id: "std", label: "330 мл", volume: "330 мл", price: 450 }]
  },

  // ==================== ВИНО И ИГРИСТОЕ (12) ====================
  {
    id: "wine_bourgeois",
    category: "wine",
    subcategory: "Игристое",
    name: "Буржуа",
    description: "Россия · игристое на выбор: брют или полусладкое",
    photo: "./assets/photos/bottles/wine_bourgeois.webp",
    tags: ["hit", "fresh", "classic"],
    styles: ["Брют", "Полусладкое"],
    variants: [
      { id: "glass", label: "Бокал 150 мл", volume: "150 мл", price: 410 },
      { id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 1700 }
    ],
    upsellGroup: "wine_glass"
  },
  {
    id: "wine_black_sea",
    category: "wine",
    subcategory: "Игристое",
    name: "Блэк Си Коллекшн",
    description: "Россия, Кубань-Вино · игристое на выбор: брют или полусладкое",
    photo: "./assets/photos/bottles/wine_black_sea.webp",
    tags: ["fresh"],
    styles: ["Брют", "Полусладкое"],
    variants: [
      { id: "glass", label: "Бокал 150 мл", volume: "150 мл", price: 520 },
      { id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 2300 }
    ],
    upsellGroup: "wine_glass"
  },
  {
    id: "wine_prosecco",
    category: "wine",
    subcategory: "Игристое",
    name: "Просекко Фиорино д'Оро",
    description: "Италия, Венето · сухое игристое (только бутылка)",
    photo: "./assets/photos/bottles/wine_prosecco.webp",
    tags: ["company", "fresh", "classic"],
    variants: [{ id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 3900 }]
  },
  {
    id: "wine_taman_blanc_dry",
    category: "wine",
    subcategory: "Белое сухое",
    name: "Шато Тамань Селект Блан (сухое)",
    description: "Россия, Тамань · свежее лёгкое белое сухое",
    photo: "./assets/photos/bottles/wine_taman_blanc_dry.webp",
    tags: ["fresh", "classic"],
    variants: [
      { id: "glass", label: "Бокал 150 мл", volume: "150 мл", price: 520 },
      { id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 2600 }
    ],
    upsellGroup: "wine_glass"
  },
  {
    id: "wine_pinot_grigio",
    category: "wine",
    subcategory: "Белое сухое",
    name: "Пино Гриджио Сант Орсола",
    description: "Италия · хрустящее лёгкое белое сухое",
    photo: "./assets/photos/bottles/wine_pinot_grigio.webp",
    tags: ["hit", "fresh", "classic"],
    variants: [
      { id: "glass", label: "Бокал 150 мл", volume: "150 мл", price: 700 },
      { id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 3300 }
    ],
    upsellGroup: "wine_glass"
  },
  {
    id: "wine_catatua",
    category: "wine",
    subcategory: "Белое сухое",
    name: "Кататуа Бранко Виньо Верде",
    description: "Португалия · лёгкое молодое белое сухое (только бутылка)",
    photo: "./assets/photos/bottles/wine_catatua.webp",
    tags: ["company", "fresh"],
    variants: [{ id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 3490 }]
  },
  {
    id: "wine_sturmwolken",
    category: "wine",
    subcategory: "Белое сухое",
    name: "Штурмволкен Пфальц Рислинг",
    description: "Германия · минеральный рислинг (только бутылка)",
    photo: "./assets/photos/bottles/wine_sturmwolken.webp",
    tags: ["company"],
    variants: [{ id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 3800 }]
  },
  {
    id: "wine_tarapaca_sb",
    category: "wine",
    subcategory: "Белое сухое",
    name: "Тарапака Совиньон Блан",
    description: "Чили · ароматный совиньон блан (только бутылка)",
    photo: "./assets/photos/bottles/wine_tarapaca_sb.webp",
    tags: ["company"],
    variants: [{ id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 3800 }]
  },
  {
    id: "wine_taman_blanc_semi",
    category: "wine",
    subcategory: "Белое полусладкое",
    name: "Шато Тамань Селект Блан (полусладкое)",
    description: "Россия, Тамань · мягкое фруктовое белое полусладкое",
    photo: "./assets/photos/bottles/wine_taman_blanc_semi.webp",
    tags: ["sweet"],
    variants: [
      { id: "glass", label: "Бокал 150 мл", volume: "150 мл", price: 520 },
      { id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 2600 }
    ],
    upsellGroup: "wine_glass"
  },
  {
    id: "wine_taman_rouge_dry",
    category: "wine",
    subcategory: "Красное сухое",
    name: "Шато Тамань Селект Руж (сухое)",
    description: "Россия, Тамань · сочное красное сухое",
    photo: "./assets/photos/bottles/wine_taman_rouge_dry.webp",
    tags: ["classic"],
    variants: [
      { id: "glass", label: "Бокал 150 мл", volume: "150 мл", price: 520 },
      { id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 2600 }
    ],
    upsellGroup: "wine_glass"
  },
  {
    id: "wine_tarapaca_cs",
    category: "wine",
    subcategory: "Красное сухое",
    name: "Каберне Совиньон Тарапака",
    description: "Чили · полнотелое красное сухое (только бутылка)",
    photo: "./assets/photos/bottles/wine_tarapaca_cs.webp",
    tags: ["company", "classic"],
    variants: [{ id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 3600 }]
  },
  {
    id: "wine_taman_rouge_semi",
    category: "wine",
    subcategory: "Красное полусладкое",
    name: "Шато Тамань Селект Руж (полусладкое)",
    description: "Россия, Тамань · округлое ягодное красное полусладкое",
    photo: "./assets/photos/bottles/wine_taman_rouge_semi.webp",
    tags: ["sweet"],
    variants: [
      { id: "glass", label: "Бокал 150 мл", volume: "150 мл", price: 520 },
      { id: "bottle", label: "Бутылка 750 мл", volume: "750 мл", price: 2600 }
    ],
    upsellGroup: "wine_glass"
  },

  // ==================== КРЕПКИЙ АЛКОГОЛЬ, ВЕРМУТЫ, ЛИКЁРЫ (28) ====================
  // Виски (8)
  {
    id: "sp_glengarry",
    category: "spirits",
    subcategory: "Виски (50 мл)",
    name: "Гленгерри",
    description: "Шотландия · купажированный скотч",
    photo: "./assets/photos/bottles/sp_glengarry.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 380 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_cola"
  },
  {
    id: "sp_ballantines",
    category: "spirits",
    subcategory: "Виски (50 мл)",
    name: "Баллантайнс",
    description: "Шотландия · классический мягкий скотч",
    photo: "./assets/photos/bottles/sp_ballantines.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 520 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_cola"
  },
  {
    id: "sp_jim_beam",
    category: "spirits",
    subcategory: "Виски (50 мл)",
    name: "Джим Бим",
    description: "США · кентуккийский бурбон",
    photo: "./assets/photos/bottles/sp_jim_beam.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 570 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_cola"
  },
  {
    id: "sp_jameson",
    category: "spirits",
    subcategory: "Виски (50 мл)",
    name: "Джемесон",
    description: "Ирландия · виски тройной дистилляции",
    photo: "./assets/photos/bottles/sp_jameson.webp",
    tags: ["hit", "strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 590 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_cola"
  },
  {
    id: "sp_bushmills",
    category: "spirits",
    subcategory: "Виски (50 мл)",
    name: "Бушмилс",
    description: "Ирландия · мягкий ирландский виски",
    photo: "./assets/photos/bottles/sp_bushmills.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 590 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_cola"
  },
  {
    id: "sp_jack_daniels",
    category: "spirits",
    subcategory: "Виски (50 мл)",
    name: "Джек Дениелс",
    description: "США · теннессийский виски",
    photo: "./assets/photos/bottles/sp_jack_daniels.webp",
    tags: ["hit", "strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 590 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_cola"
  },
  {
    id: "sp_dewars_8",
    category: "spirits",
    subcategory: "Виски (50 мл)",
    name: "Дюарс 8 лет",
    description: "Шотландия · выдержанный скотч 8 лет",
    photo: "./assets/photos/bottles/sp_dewars_8.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 630 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_citrus"
  },
  {
    id: "sp_chivas_12",
    category: "spirits",
    subcategory: "Виски (50 мл)",
    name: "Чивас Ригал 12",
    description: "Шотландия · премиальный выдержанный скотч 12 лет",
    photo: "./assets/photos/bottles/sp_chivas_12.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 820 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_citrus"
  },

  // Коньяк (3)
  {
    id: "sp_koktebel",
    category: "spirits",
    subcategory: "Коньяк (50 мл)",
    name: "Коктебель 5 лет",
    description: "Россия · выдержанный российский коньяк",
    photo: "./assets/photos/bottles/sp_koktebel.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 400 }],
    iceOptions: ["Безо льда", "Со льдом"],
    upsellGroup: "spirit_citrus"
  },
  {
    id: "sp_hennessy",
    category: "spirits",
    subcategory: "Коньяк (50 мл)",
    name: "Хеннеси ВС",
    description: "Франция · классический коньяк категории ВС",
    photo: "./assets/photos/bottles/sp_hennessy.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 1200 }],
    iceOptions: ["Безо льда", "Со льдом"],
    upsellGroup: "spirit_citrus"
  },
  {
    id: "sp_courvoisier",
    category: "spirits",
    subcategory: "Коньяк (50 мл)",
    name: "Курвуазье ВС",
    description: "Франция · цветочно-фруктовый коньяк ВС",
    photo: "./assets/photos/bottles/sp_courvoisier.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 1250 }],
    iceOptions: ["Безо льда", "Со льдом"],
    upsellGroup: "spirit_citrus"
  },

  // Вермуты, ликёры, биттеры (8)
  {
    id: "sp_martini_bianco",
    category: "spirits",
    subcategory: "Вермуты, ликёры и биттеры (50 мл)",
    name: "Мартини Бьянко",
    description: "Италия · сладкий белый вермут",
    photo: "./assets/photos/bottles/sp_martini_bianco.webp",
    tags: ["sweet", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 540 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_citrus"
  },
  {
    id: "sp_martini_fiero",
    category: "spirits",
    subcategory: "Вермуты, ликёры и биттеры (50 мл)",
    name: "Мартини Фиеро",
    description: "Италия · красный цитрусовый вермут",
    photo: "./assets/photos/bottles/sp_martini_fiero.webp",
    tags: ["fresh", "sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 540 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_tonic"
  },
  {
    id: "sp_sarti_rosa",
    category: "spirits",
    subcategory: "Вермуты, ликёры и биттеры (50 мл)",
    name: "Сарти Роза",
    description: "Италия · розовый фруктовый аперитив",
    photo: "./assets/photos/bottles/sp_sarti_rosa.webp",
    tags: ["sweet", "fresh"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 590 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_tonic"
  },
  {
    id: "sp_campari",
    category: "spirits",
    subcategory: "Вермуты, ликёры и биттеры (50 мл)",
    name: "Кампари",
    description: "Италия · классический горький красный биттер",
    photo: "./assets/photos/bottles/sp_campari.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 510 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_tonic"
  },
  {
    id: "sp_sambuca",
    category: "spirits",
    subcategory: "Вермуты, ликёры и биттеры (50 мл)",
    name: "Самбука",
    description: "Италия · сладкий анисовый ликёр",
    photo: "./assets/photos/bottles/sp_sambuca.webp",
    tags: ["strong", "sweet"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 470 }],
    iceOptions: ["Безо льда", "Со льдом"]
  },
  {
    id: "sp_baileys",
    category: "spirits",
    subcategory: "Вермуты, ликёры и биттеры (50 мл)",
    name: "Бейлиз",
    description: "Ирландия · сливочный ликёр на виски",
    photo: "./assets/photos/bottles/sp_baileys.webp",
    tags: ["sweet", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 470 }],
    iceOptions: ["Со льдом", "Безо льда"]
  },
  {
    id: "sp_absinthe",
    category: "spirits",
    subcategory: "Вермуты, ликёры и биттеры (50 мл)",
    name: "Абсент",
    description: "Крепкий полынно-анисовый напиток",
    photo: "./assets/photos/bottles/sp_absinthe.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 490 }],
    iceOptions: ["Безо льда", "Со льдом"]
  },
  {
    id: "sp_jagermeister",
    category: "spirits",
    subcategory: "Вермуты, ликёры и биттеры (50 мл)",
    name: "Егермейстер",
    description: "Германия · ледяной травяной ликёр из 56 трав",
    photo: "./assets/photos/bottles/sp_jagermeister.webp",
    tags: ["hit", "strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 500 }],
    iceOptions: ["Безо льда", "Со льдом"]
  },

  // Ром, текила, джин (5)
  {
    id: "sp_takamaka",
    category: "spirits",
    subcategory: "Ром, текила, джин (50 мл)",
    name: "Такамака светлый",
    description: "Сейшелы · светлый тростниковый ром",
    photo: "./assets/photos/bottles/sp_takamaka.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 520 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_cola"
  },
  {
    id: "sp_captain_morgan",
    category: "spirits",
    subcategory: "Ром, текила, джин (50 мл)",
    name: "Капитан Морган Тёмный",
    description: "Ямайка · тёмный пряный ром",
    photo: "./assets/photos/bottles/sp_captain_morgan.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 430 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_cola"
  },
  {
    id: "sp_tequila",
    category: "spirits",
    subcategory: "Ром, текила, джин (50 мл)",
    name: "Де Лос Дорадос",
    description: "Мексика · текила на выбор: сильвер или голд",
    photo: "./assets/photos/bottles/sp_tequila.webp",
    tags: ["hit", "strong", "classic"],
    styles: ["Сильвер", "Голд"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 520 }],
    iceOptions: ["Безо льда", "Со льдом"],
    upsellGroup: "spirit_citrus"
  },
  {
    id: "sp_sherlock",
    category: "spirits",
    subcategory: "Ром, текила, джин (50 мл)",
    name: "Шерлок",
    description: "Россия · классический можжевеловый джин",
    photo: "./assets/photos/bottles/sp_sherlock.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 310 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_tonic"
  },
  {
    id: "sp_beefeater",
    category: "spirits",
    subcategory: "Ром, текила, джин (50 мл)",
    name: "Бифитер",
    description: "Великобритания · лондонский сухой джин",
    photo: "./assets/photos/bottles/sp_beefeater.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 590 }],
    iceOptions: ["Со льдом", "Безо льда"],
    upsellGroup: "spirit_tonic"
  },

  // Водка (4)
  {
    id: "sp_tundra",
    category: "spirits",
    subcategory: "Водка (50 мл)",
    name: "Тундра",
    description: "Россия · мягкая водка на спирте Альфа",
    photo: "./assets/photos/bottles/sp_tundra.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 260 }],
    iceOptions: ["Безо льда", "Со льдом"],
    upsellGroup: "spirit_vodka"
  },
  {
    id: "sp_five_lakes",
    category: "spirits",
    subcategory: "Водка (50 мл)",
    name: "Пять озёр",
    description: "Россия · классическая сибирская водка",
    photo: "./assets/photos/bottles/sp_five_lakes.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 310 }],
    iceOptions: ["Безо льда", "Со льдом"],
    upsellGroup: "spirit_vodka"
  },
  {
    id: "sp_white_birch",
    category: "spirits",
    subcategory: "Водка (50 мл)",
    name: "Белая берёзка",
    description: "Россия · водка на натуральном берёзовом соке",
    photo: "./assets/photos/bottles/sp_white_birch.webp",
    tags: ["strong"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 435 }],
    iceOptions: ["Безо льда", "Со льдом"],
    upsellGroup: "spirit_vodka"
  },
  {
    id: "sp_finlandia",
    category: "spirits",
    subcategory: "Водка (50 мл)",
    name: "Финляндия",
    description: "Финляндия · ячменная водка на ледниковой воде",
    photo: "./assets/photos/bottles/sp_finlandia.webp",
    tags: ["strong", "classic"],
    variants: [{ id: "std", label: "50 мл", volume: "50 мл", price: 490 }],
    iceOptions: ["Безо льда", "Со льдом"],
    upsellGroup: "spirit_vodka"
  },

  // ==================== БЕЗАЛКОГОЛЬНЫЕ НАПИТКИ И КОКТЕЙЛИ (10) ====================
  {
    id: "na_lemonade",
    category: "non_alc",
    subcategory: "Безалкогольные коктейли",
    name: "Лимонад",
    description: "Фирменный лимонад (5 вкусов на выбор): стакан 400 мл или графин 1 л",
    photo: "./assets/photos/drinks/na_lemonade.webp",
    tags: ["hit", "fresh", "na"],
    flavors: ["Цитрус", "Маракуйя", "Клубника", "Ежевика", "Яблоко"],
    variants: [
      { id: "400", label: "400 мл", volume: "400 мл", price: 480 },
      { id: "1000", label: "Графин 1 л", volume: "1000 мл", price: 760 }
    ],
    upsellGroup: "lemonade"
  },
  {
    id: "na_aperol_spritz",
    category: "non_alc",
    subcategory: "Безалкогольные коктейли",
    name: "Апероль Спритц б/а",
    description: "Безалкогольный игристый цитрусово-травяной спритц",
    photo: "./assets/photos/drinks/na_aperol_spritz.webp",
    tags: ["fresh", "na", "classic"],
    variants: [{ id: "std", label: "260 мл", volume: "260 мл", price: 480 }]
  },
  {
    id: "na_mojito",
    category: "non_alc",
    subcategory: "Безалкогольные коктейли",
    name: "Мохито б/а",
    description: "Свежая мята, лайм и газированная вода со льдом",
    photo: "./assets/photos/drinks/na_mojito.webp",
    tags: ["fresh", "na", "classic"],
    variants: [{ id: "std", label: "400 мл", volume: "400 мл", price: 480 }]
  },
  {
    id: "na_sunrise",
    category: "non_alc",
    subcategory: "Безалкогольные коктейли",
    name: "Санрайз б/а",
    description: "Апельсиново-гранатовый безалкогольный коктейль",
    photo: "./assets/photos/drinks/na_sunrise.webp",
    tags: ["sweet", "na"],
    variants: [{ id: "std", label: "260 мл", volume: "260 мл", price: 480 }]
  },
  {
    id: "soft_mors",
    category: "non_alc",
    subcategory: "Соки, морсы и прохладительные",
    name: "Морс",
    description: "Ягодный морс: стакан 200 мл или графин 1 л",
    photo: "./assets/photos/drinks/soft_mors.webp",
    tags: ["fresh", "na", "classic"],
    variants: [
      { id: "200", label: "200 мл", volume: "200 мл", price: 180 },
      { id: "1000", label: "Графин 1 л", volume: "1000 мл", price: 590 }
    ],
    upsellGroup: "juice_mors"
  },
  {
    id: "soft_juice",
    category: "non_alc",
    subcategory: "Соки, морсы и прохладительные",
    name: "Сок",
    description: "Яблоко, вишня, апельсин или томатный: стакан 200 мл или графин 1 л",
    photo: "./assets/photos/drinks/soft_juice.webp",
    tags: ["na"],
    flavors: ["Яблоко", "Вишня", "Апельсин", "Томатный"],
    variants: [
      { id: "200", label: "200 мл", volume: "200 мл", price: 180 },
      { id: "1000", label: "Графин 1 л", volume: "1000 мл", price: 590 }
    ],
    upsellGroup: "juice_mors"
  },
  {
    id: "soft_water",
    category: "non_alc",
    subcategory: "Соки, морсы и прохладительные",
    name: "Минеральная вода",
    description: "Стеклянная бутылка 330 мл · с газом или без газа",
    photo: "./assets/photos/drinks/soft_water.webp",
    tags: ["fresh", "na"],
    styles: ["С газом", "Без газа"],
    iceOptions: ["Без льда", "Со льдом"],
    variants: [{ id: "std", label: "330 мл", volume: "330 мл", price: 200 }],
    upsellGroup: "water"
  },
  {
    id: "soft_cola",
    category: "non_alc",
    subcategory: "Соки, морсы и прохладительные",
    name: "Кока-кола",
    description: "Классическая кока-кола",
    photo: "./assets/photos/drinks/soft_cola.webp",
    tags: ["na", "classic"],
    iceOptions: ["Со льдом", "Безо льда"],
    variants: [{ id: "std", label: "330 мл", volume: "330 мл", price: 350 }],
    upsellGroup: "water"
  },
  {
    id: "soft_tonic",
    category: "non_alc",
    subcategory: "Соки, морсы и прохладительные",
    name: "Тоник",
    description: "Освежающий хинный тоник",
    photo: "./assets/photos/drinks/soft_tonic.webp",
    tags: ["fresh", "na", "classic"],
    iceOptions: ["Со льдом", "Безо льда"],
    variants: [{ id: "std", label: "330 мл", volume: "330 мл", price: 350 }],
    upsellGroup: "water"
  },
  {
    id: "soft_adrenaline",
    category: "non_alc",
    subcategory: "Соки, морсы и прохладительные",
    name: "Адреналин",
    description: "Энергетический напиток",
    photo: "./assets/photos/drinks/soft_adrenaline.webp",
    tags: ["na"],
    variants: [{ id: "std", label: "Банка", volume: "банка", price: 350 }]
  },

  // ==================== КОФЕ, ЧАЙ И ДОБАВКИ (26) ====================
  // Кофе (6)
  {
    id: "coffee_espresso",
    category: "hot",
    subcategory: "Кофе",
    name: "Эспрессо",
    description: "Классический чёрный кофе",
    photo: "./assets/photos/drinks/coffee_espresso.webp",
    tags: ["na", "classic"],
    variants: [{ id: "std", label: "30–35 мл", volume: "30–35 мл", price: 170 }],
    upsellGroup: "coffee"
  },
  {
    id: "coffee_americano",
    category: "hot",
    subcategory: "Кофе",
    name: "Американо",
    description: "Эспрессо с горячей водой",
    photo: "./assets/photos/drinks/coffee_americano.webp",
    tags: ["na", "classic"],
    variants: [{ id: "std", label: "150–180 мл", volume: "150–180 мл", price: 180 }],
    upsellGroup: "coffee"
  },
  {
    id: "coffee_cappuccino",
    category: "hot",
    subcategory: "Кофе",
    name: "Капучино",
    description: "Эспрессо с молоком и плотной молочной пеной",
    photo: "./assets/photos/drinks/coffee_cappuccino.webp",
    tags: ["na", "classic"],
    variants: [{ id: "std", label: "180–200 мл", volume: "180–200 мл", price: 250 }],
    upsellGroup: "coffee"
  },
  {
    id: "coffee_latte",
    category: "hot",
    subcategory: "Кофе",
    name: "Латте",
    description: "Нежный молочный кофе в высоком бокале",
    photo: "./assets/photos/drinks/coffee_latte.webp",
    tags: ["na", "sweet", "classic"],
    variants: [{ id: "std", label: "250–300 мл", volume: "250–300 мл", price: 270 }],
    upsellGroup: "coffee"
  },
  {
    id: "coffee_flat_white",
    category: "hot",
    subcategory: "Кофе",
    name: "Флэт Уайт",
    description: "Двойной эспрессо с тонкой молочной микропеной",
    photo: "./assets/photos/drinks/coffee_flat_white.webp",
    tags: ["na", "classic"],
    variants: [{ id: "std", label: "160–180 мл", volume: "160–180 мл", price: 280 }],
    upsellGroup: "coffee"
  },
  {
    id: "coffee_raf",
    category: "hot",
    subcategory: "Кофе",
    name: "Раф",
    description: "Сливочный десертный кофе с ванильным сахаром",
    photo: "./assets/photos/drinks/coffee_raf.webp",
    tags: ["na", "sweet"],
    variants: [{ id: "std", label: "250–300 мл", volume: "250–300 мл", price: 300 }],
    upsellGroup: "coffee"
  },

  // Чай (7)
  {
    id: "tea_assam",
    category: "hot",
    subcategory: "Чай (чайник 600 мл)",
    name: "Чай Ассам",
    description: "Чёрный индийский листовой чай",
    photo: "./assets/photos/drinks/tea_assam.webp",
    tags: ["na", "company", "classic"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 340 }],
    upsellGroup: "tea"
  },
  {
    id: "tea_earl_grey",
    category: "hot",
    subcategory: "Чай (чайник 600 мл)",
    name: "Чай Эрл Грей",
    description: "Чёрный чай с бергамотом",
    photo: "./assets/photos/drinks/tea_earl_grey.webp",
    tags: ["na", "company", "classic"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 340 }],
    upsellGroup: "tea"
  },
  {
    id: "tea_wild_cherry",
    category: "hot",
    subcategory: "Чай (чайник 600 мл)",
    name: "Чай Дикая вишня",
    description: "Чёрный чай с ароматом спелой лесной вишни",
    photo: "./assets/photos/drinks/tea_wild_cherry.webp",
    tags: ["na", "company"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 340 }],
    upsellGroup: "tea"
  },
  {
    id: "tea_sencha",
    category: "hot",
    subcategory: "Чай (чайник 600 мл)",
    name: "Чай Сенча",
    description: "Освежающий зелёный листовой чай",
    photo: "./assets/photos/drinks/tea_sencha.webp",
    tags: ["na", "company", "classic"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 340 }],
    upsellGroup: "tea"
  },
  {
    id: "tea_milk_oolong",
    category: "hot",
    subcategory: "Чай (чайник 600 мл)",
    name: "Чай Молочный Улун",
    description: "Нежный улун со сливочно-карамельным ароматом",
    photo: "./assets/photos/drinks/tea_milk_oolong.webp",
    tags: ["na", "company", "classic"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 340 }],
    upsellGroup: "tea"
  },
  {
    id: "tea_mango_oolong",
    category: "hot",
    subcategory: "Чай (чайник 600 мл)",
    name: "Чай Манговый улун",
    description: "Фруктовый улун с ароматом спелого манго",
    photo: "./assets/photos/drinks/tea_mango_oolong.webp",
    tags: ["na", "company"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 340 }],
    upsellGroup: "tea"
  },
  {
    id: "tea_jasmine",
    category: "hot",
    subcategory: "Чай (чайник 600 мл)",
    name: "Чай Жасмин",
    description: "Зелёный чай с цветками жасмина",
    photo: "./assets/photos/drinks/tea_jasmine.webp",
    tags: ["na", "company", "classic"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 340 }],
    upsellGroup: "tea"
  },

  // Чай без чая (6)
  {
    id: "tnt_currant_mint",
    category: "hot",
    subcategory: "Чай без чая (чайник 600 мл)",
    name: "Смородина & мята",
    description: "Авторский горячий ягодно-мятный настой без чайного листа",
    photo: "./assets/photos/drinks/tnt_currant_mint.webp",
    tags: ["na", "fresh", "company"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 530 }],
    upsellGroup: "tea"
  },
  {
    id: "tnt_raspberry_passion",
    category: "hot",
    subcategory: "Чай без чая (чайник 600 мл)",
    name: "Малина & маракуйя",
    description: "Сладкая малина в балансе с тропической маракуйей",
    photo: "./assets/photos/drinks/tnt_raspberry_passion.webp",
    tags: ["na", "sweet", "company"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 530 }],
    upsellGroup: "tea"
  },
  {
    id: "tnt_mulled",
    category: "hot",
    subcategory: "Чай без чая (чайник 600 мл)",
    name: "Глинтвейн б/а",
    description: "Безалкогольный пряный согревающий напиток со специями",
    photo: "./assets/photos/drinks/tnt_mulled.webp",
    tags: ["na", "sweet", "company"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 530 }],
    upsellGroup: "tea"
  },
  {
    id: "tnt_sea_buckthorn",
    category: "hot",
    subcategory: "Чай без чая (чайник 600 мл)",
    name: "Пряная облепиха с апельсином",
    description: "Солнечная облепиха, апельсин и согревающие специи",
    photo: "./assets/photos/drinks/tnt_sea_buckthorn.webp",
    tags: ["na", "company"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 530 }],
    upsellGroup: "tea"
  },
  {
    id: "tnt_cranberry_orange",
    category: "hot",
    subcategory: "Чай без чая (чайник 600 мл)",
    name: "Клюква & апельсин",
    description: "Терпкая клюква и сладкий апельсин",
    photo: "./assets/photos/drinks/tnt_cranberry_orange.webp",
    tags: ["na", "fresh", "company"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 530 }],
    upsellGroup: "tea"
  },
  {
    id: "tnt_ginger_lemon",
    category: "hot",
    subcategory: "Чай без чая (чайник 600 мл)",
    name: "Имбирь & лимон",
    description: "Бодрящий свежий имбирь и кислинка лимона",
    photo: "./assets/photos/drinks/tnt_ginger_lemon.webp",
    tags: ["na", "fresh", "company"],
    variants: [{ id: "std", label: "600 мл", volume: "600 мл", price: 530 }],
    upsellGroup: "tea"
  },

  // Дополнительно (7)
  {
    id: "addon_lemon",
    category: "hot",
    subcategory: "Дополнительно к напиткам",
    name: "Лимон (нарезка)",
    description: "Дольки свежего лимона отдельно к напитку",
    photo: "./assets/photos/drinks/addon_lemon.webp",
    tags: ["na"],
    variants: [{ id: "std", label: "Порция", volume: "порция", price: 100 }]
  },
  {
    id: "addon_honey",
    category: "hot",
    subcategory: "Дополнительно к напиткам",
    name: "Мёд",
    description: "Натуральный мёд в розетке к чаю",
    photo: "./assets/photos/drinks/addon_honey.webp",
    tags: ["na"],
    variants: [{ id: "std", label: "Порция", volume: "порция", price: 100 }]
  },
  {
    id: "addon_cream",
    category: "hot",
    subcategory: "Дополнительно к напиткам",
    name: "Сливки",
    description: "Порция сливок к кофе или чаю",
    photo: "./assets/photos/drinks/addon_cream.webp",
    tags: ["na"],
    variants: [{ id: "std", label: "Порция", volume: "порция", price: 100 }]
  },
  {
    id: "addon_mint",
    category: "hot",
    subcategory: "Дополнительно к напиткам",
    name: "Мята",
    description: "Свежая мята к чаю или напиткам",
    photo: "./assets/photos/drinks/addon_mint.webp",
    tags: ["na"],
    variants: [{ id: "std", label: "Порция", volume: "порция", price: 100 }]
  },
  {
    id: "addon_thyme",
    category: "hot",
    subcategory: "Дополнительно к напиткам",
    name: "Чабрец",
    description: "Ароматный чабрец к чайнику",
    photo: "./assets/photos/drinks/addon_thyme.webp",
    tags: ["na"],
    variants: [{ id: "std", label: "Порция", volume: "порция", price: 100 }]
  },
  {
    id: "addon_milk",
    category: "hot",
    subcategory: "Дополнительно к напиткам",
    name: "Молоко",
    description: "Молочник к чаю или кофе",
    photo: "./assets/photos/drinks/addon_milk.webp",
    tags: ["na"],
    variants: [{ id: "std", label: "Порция", volume: "порция", price: 80 }]
  },
  {
    id: "addon_syrup",
    category: "hot",
    subcategory: "Дополнительно к напиткам",
    name: "Сироп",
    description: "Сироп в кофе или напиток по вкусу",
    photo: "./assets/photos/drinks/addon_syrup.webp",
    tags: ["na"],
    variants: [{ id: "std", label: "Порция", volume: "порция", price: 80 }]
  }
];

export const ITEM_ALIASES = {
  pornstar: ["pornstar", "martini", "порн стар"],
  negroni: ["negroni"],
  aperol_spritz: ["aperol", "spritz", "апероль шприц"],
  campari_spritz: ["campari", "spritz"],
  sarti_spritz: ["sarti", "spritz"],
  fiero_tonic: ["martini", "fiero", "tonic"],
  mojito: ["mojito"],
  long_island: ["long island", "лонг айлэнд"],
  white_long_island: ["white long island"],
  gin_collins: ["gin collins"],
  whiskey_sour: ["whiskey sour", "виски саур"],
  whiskey_sour_pf: ["whiskey sour", "passion fruit"],
  gin_tonic: ["gin tonic", "g&t"],
  vodka_energy: ["vodka energy"],
  whiskey_cola: ["whiskey cola"],
  rum_cola: ["rum cola", "cuba libre", "куба либре"],
  white_russian: ["white russian"],
  beer_stella: ["стелла", "стела", "артуа", "stella artois", "лагер"],
  beer_amberweiss: ["амбервайс", "амбер вайс", "amber weiss", "пшеничное"],
  beer_stella_na: ["стелла", "стела", "артуа", "безалкогольное пиво", "stella"],
  beer_pabst: ["pabst", "pbr", "blue ribbon"],
  wine_prosecco: ["prosecco", "просеко", "игристое"],
  wine_pinot_grigio: ["pinot grigio"],
  wine_sturmwolken: ["riesling", "рислинг"],
  wine_tarapaca_sb: ["sauvignon blanc", "tarapaca"],
  wine_tarapaca_cs: ["cabernet sauvignon", "tarapaca"],
  sp_glengarry: ["glengarry"],
  sp_ballantines: ["ballantines", "ballantine"],
  sp_jim_beam: ["jim beam", "бурбон"],
  sp_jameson: ["jameson", "джеймсон", "ирландский виски"],
  sp_bushmills: ["bushmills"],
  sp_jack_daniels: ["jack daniels", "jack daniel", "джек дэниелс", "джек"],
  sp_dewars_8: ["dewars", "dewar"],
  sp_chivas_12: ["chivas", "regal"],
  sp_hennessy: ["hennessy", "хеннесси"],
  sp_courvoisier: ["courvoisier", "курвуазье"],
  sp_martini_bianco: ["martini", "bianco"],
  sp_martini_fiero: ["martini", "fiero"],
  sp_sarti_rosa: ["sarti", "rosa"],
  sp_campari: ["campari"],
  sp_sambuca: ["sambuca"],
  sp_baileys: ["baileys", "бейлис"],
  sp_absinthe: ["absinthe"],
  sp_jagermeister: ["jagermeister", "jager", "ягер", "егер", "ягермейстер"],
  sp_takamaka: ["takamaka"],
  sp_captain_morgan: ["captain morgan", "морган"],
  sp_tequila: ["tequila", "текила"],
  sp_sherlock: ["sherlock"],
  sp_beefeater: ["beefeater"],
  sp_finlandia: ["finlandia"],
  na_aperol_spritz: ["aperol", "spritz"],
  na_mojito: ["mojito"],
  soft_cola: ["cola", "coca cola", "кола", "кока кола"],
  soft_tonic: ["tonic"],
  soft_adrenaline: ["adrenaline", "энергетик"],
  coffee_espresso: ["espresso"],
  coffee_americano: ["americano"],
  coffee_cappuccino: ["cappuccino"],
  coffee_latte: ["latte"],
  coffee_flat_white: ["flat white", "флет уайт"],
  coffee_raf: ["raf"]
};

for (const item of MENU_ITEMS) {
  if (ITEM_ALIASES[item.id]) {
    item.aliases = ITEM_ALIASES[item.id];
  }
}

export const ITEMS_BY_ID = Object.fromEntries(MENU_ITEMS.map((item) => [item.id, item]));
