# Промпты для генерации фото всех напитков бара Kitch (133 позиции)

> **Охват:** 133 / 133 позиции барного меню (`js/menu-data.js`), строго синхронизированные по посуде, льду, текстуре, методу и украшениям с [`Барный_тренажер_72ч.html`](../Барный_тренажер_72ч.html).  
> **Стиль:** Ночная luxury-эстетика меню-референса (обсидианово-бордовый фон `#090406` / `#13090C`, тёплое рубиново-винное контровое свечение `#5E0B22`–`#8E1030`, глянцевая тёмная барная поверхность с мягким отражением, драматичный студийный контровой и контурный свет, хрустальный блеск льда и капель конденсата — дорого, сочно, вызывающе).  
> **Состав файла:**
> - **84 позиции с нуля / перегенерация подачи:** 28 коктейлей и сетов шотов, 20 авторских/домашних настоек и сета, 10 Б/А напитков, 6 кофе, 13 чаёв (с жёсткой привязкой 1-в-1 к единому чайнику 600 мл) и 7 добавок.
> - **49 позиций перегенерации реальных фото бутылок (`./assets/photos/bottles/*.webp`):** 3 настойки «Гастроном», 6 сортов пива, 12 вин и игристых, 28 крепких напитков, вермутов, ликёров и биттеров.

---

## Единый визуальный стиль (Master Style Bible)

Все 133 изображения должны выглядеть как одна цельная коммерческая фотосессия для премиального ночного бара:

- **Фон и атмосфера:** бесшовный глубокий ночной обсидианово-бордовый студийный фон (`#090406` к краям) с чувственным мягким радиальным свечением цвета тёплого бордо/рубина (`#5E0B22` → `#8E1030`) строго позади напитка.
- **Поверхность:** тёмная сатиново-глянцевая барная столешница цвета обсидиана и чёрного дерева с мягким зеркальным отражением у основания посуды.
- **Свет:** высококлассный рекламный свет для напитков — чёткие контурные блики, вырезающие силуэт стекла; направленный контровой свет сквозь жидкость, зажигающий её как драгоценный камень; искрящиеся грани хрусталя и кристально чистого льда; микрокапли конденсата на холодном стекле или тончайшая вуаль горячего пара над кофе и чаем.
- **Камера и кадрирование:** `1:1` (квадрат под карточки мобильного меню), центрированная композиция с чистым запасом тёмного фона по краям; съёмка на уровне глаз или под лёгким углом `10–12°`, объектив `85mm f/2.8`, бритвенная резкость по бокалу, льду, жидкости, пене и гарнишу.
- **Параметры генерации:** `Aspect Ratio 1:1`, высокое разрешение (например, `1024×1024` или `1536×1536`), последующая конвертация в `.webp` по указанному `Target`-пути.

### Универсальный Negative Prompt (добавлять в каждый запрос)

```text
text, typography, price tags, watermarks, UI buttons, hands, human figures, straws unless specified, messy bar clutter, bright white studio background, flat lighting, cheap neon purple/cyan glow, plastic cups, cartoonish render, low contrast
```

---

## Эталон чайника (Canonical Teapot Lock — 1-в-1 для всех 13 чаёв)

> **Правило 1-в-1 (7 классических чаёв `tea_*` + 6 «Чаёв без чая» `tnt_*`):**  
> 1. Сначала сгенерируйте **`tea_assam`** (первый в Разделе 8) и выберите лучший результат как **мастер-референс** (`teapot_master.png`).  
> 2. Для остальных 12 позиций (`tea_earl_grey` … `tnt_ginger_lemon`) загружайте `teapot_master.png` как **Image Reference (img2img / Edit)** и применяйте соответствующий промпт ниже: геометрия чайника, крышка, ручка, носик, ракурс, стол, отражение и свет остаются абсолютно идентичными — меняется **только** цвет/прозрачность настоя внутри и видимые ягоды/фрукты/специи внутри колбы (для «Чая без чая»).

**Фиксированная спецификация чайника (зашита дословно во все 13 промптов):**
> *Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height on a sleek dark obsidian-mahogany satin-gloss bar surface with a soft warm mirror reflection underneath, deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial rim glow behind the teapot, delicate translucent wisp of hot steam curling gently from the spout tip.*

---

## Протокол перегенерации реальных фото бутылок (49 позиций)

Для всех позиций, у которых уже есть студийное фото бутылки в `./assets/photos/bottles/<id>.webp`:
1. Загрузите указанный файл `./assets/photos/bottles/<id>.webp` как **Image Reference** в генератор (режим *Restyle / Product Placement / Edit*).
2. Цель промпта: **на 100% сохранить подлинную форму бутылки, колпачок/фольгу, дизайн и типографику этикетки**, полностью заменив плоский белый фон на ночной обсидианово-бордовый барный стиль с зеркальным бликом столешницы, конденсатом (для охлаждаемых позиций) и — где предусмотрено картой — каноническим бокалом/стопкой из тренажёра рядом с бутылкой.
3. Для 3 разливных сортов пива (`beer_stella`, `beer_amberweiss`, `beer_khamovniki`) файл из `bottles/` используется как референс бренда/логотипа бокала, а главным героем в кадре выступает запотевший высокий бокал разливного пива с пышной шапкой пены.

---

## Раздел 1. Коктейли и сеты шотов (28 позиций)

### 1.1. `izi` — Изи
- **Target:** `./assets/photos/drinks/izi.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Шале / Купе / Мартинка · Безо льда · Шейк (`130 мл` премикс: джин, черника, лаванда, лимон, анчан + пищевой глиттер) · Гарниш: 1 мармелад на шпажке.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A chilled crystal coupe glass without ice, filled with a luminous deep blueberry-lavender indigo-violet cocktail glowing from within with subtle swirling edible pearl shimmer glitter. Resting gracefully across the rim is one translucent jewel-like fruit gummy skewered on a sleek dark gold cocktail pick. Crisp cold micro-condensation mist on the delicate coupe bowl, razor-sharp rim lighting carving out the glass silhouette. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a soft warm mirror reflection beneath the stem. Seamless deep nocturnal obsidian-burgundy background (#090406) with a sensuous warm crimson-burgundy radial glow (#6E0E28) right behind the glass. 85mm f/2.8 commercial beverage studio shot, rich jewel tones, provocative upscale lounge mood.
```

### 1.2. `miami_mellow` — Майами Меллоу
- **Target:** `./assets/photos/drinks/miami_mellow.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Флюте · Безо льда · Шейк (`100 мл` заготовка: текила, дынный ликёр, сироп дыня, пюре лимона) · Гарниш: строго без гарниша.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A tall, slender crystal champagne flute without ice and strictly without any garnish, filled with a vibrant glowing melon-emerald bright green translucent cocktail (tequila and melon). Focused studio backlighting ignites the vivid emerald-lime liquid like liquid jade, with delicate chilled condensation droplets beading on the slender glass. Sleek dark obsidian-mahogany satin-gloss bar tabletop with a soft mirror reflection under the flute base. Seamless deep nocturnal obsidian-burgundy background (#090406) with a soft warm crimson-burgundy radial backlight (#6E0E28) contrasting dramatically against the glowing green drink. 85mm f/2.8 commercial studio photography, crisp high contrast, seductive night bar aesthetic.
```

### 1.3. `mona_lisa` — Мона Лиза
- **Target:** `./assets/photos/drinks/mona_lisa.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Шале / Купе / Мартинка · Безо льда · Шейк (`70 мл` премикс + `20 г` белок + `15 г` сахар) · Гарниш: сублимированная малина (опционально щепотка корицы).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. An elegant crystal coupe glass without ice, filled with a seductive rich raspberry-crimson gin sour cocktail crowned with a thick, velvety snow-white egg-white foam cap. Scattered provocatively across the silky foam are crisp ruby-red crushed freeze-dried raspberry pieces and a whisper of warm cinnamon dust. Dramatic studio backlighting makes the deep berry-red body glow warmly beneath the pristine white foam. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a soft warm reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson radial rim glow (#7A0F2C) behind the glass. 85mm f/2.8 editorial cocktail photography, crisp detail, irresistible luxury bar appeal.
```

### 1.4. `venera` — Венера Милосская
- **Target:** `./assets/photos/drinks/venera.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Шале / Купе / Мартинка · Безо льда · Шейк (`90 мл` премикс + `20 г` белок: джин, кокосовый ликёр, сироп кокос, персик, лимон) · Гарниш: кокосовая стружка `10 г` сверху на пену.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. An elegant wide crystal coupe glass without ice, filled with a silky pale peach-ivory tropical coconut-gin sour topped with a lush, dense white egg-white foam cap. Generously dusted across the surface of the foam are crisp snowy-white shredded coconut flakes catching warm studio highlights. Soft backlighting gives the creamy peach-ivory cocktail a warm pearlescent glow. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a subtle mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a sensuous warm crimson-burgundy radial glow (#6E0E28) behind the coupe. 85mm f/2.8 luxury beverage studio shot, tactile textures, seductive nocturnal mood.
```

### 1.5. `david` — Давид
- **Target:** `./assets/photos/drinks/david.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рокс · Полный бокал льда · Билд (`70 мл` заготовка: Егермейстер, ежевика, лимон + `50 мл` газ. воды) · Гарниш: взбитая пена и взрывная карамель.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base faceted crystal rocks glass packed with crystal-clear ice cubes, filled with a dark, mysterious blackberry-herbal garnet-amber cocktail (Jägermeister and blackberry with subtle effervescence), crowned with a luxurious cloud-like dome of whipped foam generously sprinkled with glistening amber-gold popping candy crystals. Dramatic rim lighting illuminates the faceted crystal, ice refractions, and sparkling candy crystals on the foam. Sleek dark obsidian-mahogany satin-gloss bar tabletop with a crisp reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28) behind the glass. 85mm f/2.8 high-contrast bar photography, bold and provocative.
```

### 1.6. `persey` — Персей Чиллини
- **Target:** `./assets/photos/drinks/persey.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Строго Флюте (единственный белковый во флюте!) · Безо льда · Шейк (`80 мл` премикс + `30 мл` ананасовый сок + `20 г` белок) · Гарниш: только белковая пенка, без доп. гарниша.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A tall, slender crystal champagne flute without ice and without any fruit garnish, filled with a radiant golden-pineapple translucent tequila sour crowned with a crisp, silky snow-white egg-white foam cap. Focused studio backlighting makes the golden pineapple liquid glow brilliantly like liquid amber against the dark backdrop, contrasting with the smooth white micro-foam crown. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a soft mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial glow (#6E0E28) behind the flute. 85mm f/2.8 commercial beverage photography, ultra-clean luxury minimalism.
```

### 1.7. `aura` — Аура
- **Target:** `./assets/photos/drinks/aura.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Хайбол · Полный бокал льда · Шейк (`85 мл` премикс + `70 мл` апельсиновый сок, строго без белка!) · Гарниш: долька апельсина.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A tall sleek crystal highball glass packed with glistening crystal-clear ice cubes, filled with a vibrant jewel-like tropical turquoise-emerald citrus rum cocktail (Blue Curaçao, passionfruit, and orange juice) with strictly no egg-white foam. Garnished with a fresh, juicy bright orange wedge perched boldly at the rim. Focused studio backlighting illuminates the glowing exotic lagoon-turquoise liquid and sharp ice facets, with fine chilled condensation beading down the glass. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a soft crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial cocktail shot.
```

### 1.8. `flirt` — Флерт
- **Target:** `./assets/photos/drinks/flirt.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Флюте · Безо льда · Билд (`90 мл` премикс на грушевой настойке и кордиале + `100 мл` игристое Буржуа Брют) · Гарниш: слайс свежей груши (`15 г`).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A tall, slender crystal champagne flute without ice, filled with a luminous pale champagne-gold sparkling pear cocktail alive with delicate rising streams of fine effervescent bubbles. Garnished with a paper-thin, crisp slice of fresh ripe pear draped gracefully on the glass rim. Fine chilled condensation mist on the crystal flute, crisp rim lighting catching the golden bubbles and pear slice. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a soft mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28) behind the flute. 85mm f/2.8 editorial cocktail photography.
```

### 1.9. `pornstar` — Порнстар Мартини
- **Target:** `./assets/photos/drinks/pornstar.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Шале / Купе / Мартинка безо льда + шот `40 мл` Буржуа Брют отдельно · Шейк · Гарниш: шот игристого рядом (по классике — половинка маракуйи).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. An iconic pairing on a sleek dark obsidian-mahogany satin-gloss bar tabletop: a wide crystal coupe glass without ice filled with a vibrant glowing golden-orange passionfruit martini topped with a velvety white egg-white foam cap and half a fresh passionfruit floating jewel-like on the foam, flanked right beside its base by a sleek crystal 50 ml shot glass filled with effervescent pale gold sparkling Brut champagne showing fine rising bubbles. Dramatic backlighting ignites the rich tropical orange liquid and sparkling shot glass. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar photography.
```

### 1.10. `negroni` — Негрони
- **Target:** `./assets/photos/drinks/negroni.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рокс · Обычный или крупный лёд · Стир (`90 мл` премикс: Мартини Россо, джин, Кампари) · Гарниш: долька или цедра апельсина (`10 г`).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base cut-crystal diamond-faceted rocks glass matching the luxury reference style, holding a crystal-clear large ice cube submerged in a deeply luminous, jewel-like ruby-crimson Negroni cocktail (strictly clear stirred liquid, no foam). Crowned with a twisted ribbon of fresh glossy orange peel releasing subtle citrus oils on top. Razor-sharp rim highlights across the crystal facets and ice, rich ruby backlighting glowing from inside the glass. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm ruby-amber reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#7A0F2C). 85mm f/2.8 editorial cocktail shot.
```

### 1.11. `aperol_spritz` — Апероль Спритц
- **Target:** `./assets/photos/drinks/aperol_spritz.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Винный бокал · Полный бокал льда · Билд (`60` Апероль + `120` Буржуа Брют + `50` газ. вода) · Гарниш: долька апельсина (`20 г`).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A large, thin-walled crystal wine glass on a tall slender stem, packed with crystal-clear ice cubes and filled with a radiant, glowing sunset-orange Aperol Spritz alive with crisp sparkling bubbles and chilled micro-condensation droplets on the bowl. Garnished with a vibrant, juicy half-wheel slice of fresh orange tucked cleanly inside the rim. Dramatic backlighting makes the bittersweet orange spritz blaze brilliantly against the dark setting. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm orange-crimson reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage shot.
```

### 1.12. `campari_spritz` — Кампари Спритц
- **Target:** `./assets/photos/drinks/campari_spritz.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Винный бокал · Полный бокал льда · Билд (`60` Кампари + `120` Буржуа Брют + `50` газ. вода) · Гарниш: долька апельсина.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A large, thin-walled crystal wine glass on a tall slender stem, packed with crystal-clear ice cubes and filled with a luminous, deeply saturated ruby-scarlet Campari Spritz sparkling with fine rising bubbles and crisp chilled condensation droplets. Garnished with a fresh bright orange slice tucked inside the rim for striking color contrast. Backlighting pierces through the ice and crimson liquid like cut ruby crystal. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a rich crimson reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#7A0F2C). 85mm f/2.8 luxury cocktail photography.
```

### 1.13. `sarti_spritz` — Сарти Спритц
- **Target:** `./assets/photos/drinks/sarti_spritz.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Винный бокал · Полный бокал льда · Билд (`60` Сарти Роза + `120` Буржуа Брют + `50` газ. вода) · Гарниш: долька апельсина.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A large, thin-walled crystal wine glass on a tall slender stem, packed with crystal-clear ice cubes and filled with a seductive, jewel-like vibrant rose-coral pink Sarti Spritz sparkling with lively effervescent bubbles and delicate condensation droplets. Garnished with a fresh juicy blood-orange or sweet orange slice nestled at the rim. Focused studio backlighting gives the rosy-pink liquid an irresistible luminous glow. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm pink-crimson reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial cocktail shot.
```

### 1.14. `fiero_tonic` — Мартини Фиеро Тоник
- **Target:** `./assets/photos/drinks/fiero_tonic.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Строго Рокс (не винный и не хайбол!) · Полный рокс льда · Билд (`50 мл` Мартини Фиеро + тоник до фула) · Гарниш: долька апельсина.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base crystal rocks glass packed to the brim with crystal-clear ice cubes, filled with a glowing blood-orange ruby-red Martini Fiero & Tonic sparkling with crisp fizzy tonic bubbles and chilled condensation on the exterior glass. Garnished with a fresh juicy orange wedge nestled among the ice at the rim. Crisp studio rim lighting carves out the heavy glass base and ice facets while backlighting sets the scarlet-citrus liquid aglow. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar photography.
```

### 1.15. `mojito` — Мохито
- **Target:** `./assets/photos/drinks/mojito.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Хайбол · Много льда (кубик / краш) · Билд (`50` ром, лайм, мята, сахар, лимон, сироп Мохито, содовая) · Гарниш: пышная веточка свежей мяты (`10 г`) и лайм (`33 г`).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A tall, sparkling crystal highball glass packed full with crystal-clear cracked and cubed ice, filled with a refreshing effervescent Mojito bursting with vibrant emerald-green mint leaves, fresh juicy lime wedges suspended in ice, and lively soda bubbles. Crowned generously at the top with a lush, dewy bouquet sprig of fresh green mint and a crisp lime wheel, with fine chilled condensation beading down the glass. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a cool silver-green reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial glow (#5E0B22). 85mm f/2.8 high-contrast bar photography.
```

### 1.16. `long_island` — Лонг Айленд
- **Target:** `./assets/photos/drinks/long_island.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Хайбол · Полный бокал льда · Билд (`80` премикс + `20` пюре лимона + `20` сах. сироп + кока-кола до фула) · Гарниш: долька лимона (`20 г`).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A tall sleek crystal highball glass packed with glistening crystal-clear ice cubes, filled with a rich dark mahogany-amber Long Island Iced Tea glowing warmly with golden caramel highlights and gentle cola effervescence. Garnished cleanly with a fresh, bright yellow lemon wedge perched on the glass rim. Chilled micro-condensation droplets cling to the tall glass, caught by sharp studio rim lighting. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm amber reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial cocktail shot.
```

### 1.17. `white_long_island` — Белый Лонг Айленд
- **Target:** `./assets/photos/drinks/white_long_island.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Хайбол · Полный бокал льда · Билд (`80` премикс + `20` пюре лимона + `30` сах. сироп + Буржуа Брют до фула) · Гарниш: долька лимона.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A tall sleek crystal highball glass packed with glistening crystal-clear ice cubes, filled with a radiant, pale champagne-gold White Long Island sparkling brightly with fine rising Brut champagne bubbles and chilled mist. Garnished cleanly with a crisp yellow lemon wedge perched on the rim. Backlighting turns the clear ice cubes and pale golden effervescent drink into a luminous diamond-like column of light. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a golden mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar photography.
```

### 1.18. `green_fairy` — Зелёная фея лайт
- **Target:** `./assets/photos/drinks/green_fairy.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Хайбол · Полный бокал льда · Билд (`80` премикс с абсентом, ромом, водкой, дыней, блю кюрасао + `20` пюре лимона + энергетик до фула) · Гарниш: долька лимона или лайма.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A tall sleek crystal highball glass packed with glistening crystal-clear ice cubes, filled with an electrifying, jewel-like glowing emerald-green Green Fairy cocktail sparkling with lively energy-drink bubbles and icy condensation on the glass. Garnished with a vibrant fresh lime wedge on the rim. Focused studio backlighting sets the vivid emerald liquid ablaze with hypnotic depth against the dark obsidian backdrop. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with an emerald reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial glow (#5E0B22). 85mm f/2.8 seductive commercial cocktail shot.
```

### 1.19. `gin_collins` — Джин Коллинз
- **Target:** `./assets/photos/drinks/gin_collins.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Хайбол · Полный бокал льда · Шейк (`100` премикс + `50` яблочный сок, без газированной воды!) · Гарниш: сублимированная малина.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A tall sleek crystal highball glass packed with crystal-clear ice cubes, filled with a luscious, velvety blush-pink strawberry-peach translucent Gin Collins (strictly still shaken fruit mix, no soda bubbles) with chilled condensation droplets on the glass. Crowned atop the ice with an artistic scattering of vibrant ruby-red crushed freeze-dried raspberry crumbs. Dramatic rim lighting and soft backlighting highlight the seductive rose-blush hue and crisp ice facets. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm rosy reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar shot.
```

### 1.20. `whiskey_sour` — Виски сауэр
- **Target:** `./assets/photos/drinks/whiskey_sour.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рокс (основная подача со льдом; также допустимо купе безо льда) · Шейк (`50` виски, `30` пюре лимона, `20` сах. сироп, `20` белок) · Гарниш: строго без гарниша (только белковая пенка).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base diamond-faceted crystal rocks glass with crystal-clear ice cubes, filled with a rich glowing golden-amber Whiskey Sour topped with a thick, silky snow-white egg-white foam cap, strictly without any garnish. Razor-sharp rim highlights illuminate the crystal facets and glossy smooth foam texture, while backlighting makes the amber whiskey body glow like liquid gold. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm amber reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 editorial cocktail photography.
```

### 1.21. `whiskey_sour_pf` — Виски сауэр маракуйя
- **Target:** `./assets/photos/drinks/whiskey_sour_pf.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рокс со льдом (основная подача; или купе безо льда) · Шейк (`50` виски, `30` пюре лимона, `20` сироп маракуйя, `20` белок) · Гарниш: строго без гарниша (только белковая пенка).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base diamond-faceted crystal rocks glass with crystal-clear ice cubes, filled with a vibrant, luminous sunny passionfruit-amber Whiskey Sour Passionfruit cocktail crowned with a thick, glossy snow-white egg-white foam cap, strictly without any garnish. Studio backlighting makes the exotic golden-orange whiskey body blaze brightly beneath the velvety white foam. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm golden reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar photography.
```

### 1.22. `gin_tonic` — Джин тоник
- **Target:** `./assets/photos/drinks/gin_tonic.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Строго Рокс (не хайбол!) · Полный рокс льда · Билд (`50` джин + тоник до фула) · Гарниш: строго свежий огурец (не лимон!).

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base crystal rocks glass packed full with crystal-clear ice cubes, filled with a razor-sharp sparkling clear Gin & Tonic alive with crisp fine tonic bubbles and cool micro-condensation on the glass. Garnished inside with an elegant curled ribbon and crisp slices of fresh vibrant green cucumber (strictly cucumber, no lemon or lime). Focused rim lighting makes the clear ice, sparkling bubbles, and fresh green cucumber glow crisply. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a clean mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```

### 1.23. `vodka_energy` — Водка энергетик
- **Target:** `./assets/photos/drinks/vodka_energy.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Строго Рокс · Полный рокс льда · Билд (`50` водка + энергетик до фула) · Гарниш: без обязательного гарниша.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base faceted crystal rocks glass packed with crystal-clear ice cubes, filled with a glowing bright golden-amber Vodka Energy mix sparkling intensely with crisp effervescent bubbles and cold condensation droplets on the exterior glass, strictly without garnish. Dramatic backlighting ignites the luminous electric-gold liquid and crystalline ice facets. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm golden reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 high-contrast bar photography.
```

### 1.24. `whiskey_cola` — Виски кола
- **Target:** `./assets/photos/drinks/whiskey_cola.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рокс · Полный бокал льда · Билд (`50` виски + кока-кола до фула) · Гарниш: без обязательного гарниша.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base crystal rocks glass packed with glistening crystal-clear ice cubes, filled with a classic dark caramel-mahogany Whiskey Cola sparkling with delicate fizzy bubbles and warm golden-amber rim glow along the ice edges, strictly without garnish. Crisp chilled condensation droplets bead across the glass. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm amber reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial cocktail shot.
```

### 1.25. `rum_cola` — Ром кола
- **Target:** `./assets/photos/drinks/rum_cola.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Строго Рокс · Полный рокс льда · Билд (`50` ром + кока-кола до фула) · Гарниш: без обязательного гарниша.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base crystal rocks glass packed with crystal-clear ice cubes, filled with a rich, deep mahogany-cola Rum & Cola sparkling with fine fizzy bubbles and warm glowing amber highlights piercing through the ice, strictly without garnish. Crisp chilled condensation droplets on the glass, razor-sharp rim light defining the heavy glass base. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar photography.
```

### 1.26. `white_russian` — Белый русский
- **Target:** `./assets/photos/drinks/white_russian.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рокс · Полный бокал льда · Слои (`30` водка + `30` кофейный ликёр + `30 г` сливки 10% сверху слоем, не перемешивать!) · Гарниш: без украшения.

```text
Ultra-appetizing luxury cocktail photography, 1:1 square centered composition. A heavy-base crystal rocks glass packed with crystal-clear ice cubes, showcasing a dramatic unmixed two-tone White Russian cocktail: deep espresso-brown vodka and coffee liqueur glowing darkly at the bottom, crowned by a distinct velvety thick layer of cold snow-white 10% cream softly swirling at the boundary without mixing completely, strictly without garnish. Crisp studio rim light catches the ice and glossy cream layer. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a clean reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 editorial cocktail photography.
```

### 1.27. `shots_hiroshima` — Шоты Хиросима
- **Target:** `./assets/photos/drinks/shots_hiroshima.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Сет 5 стопок × 50 мл (`250 мл`) · Безо льда · Слои (Самбука низ, Бейлиз середина, Абсент верх + капли гренадина) · Гарниш: без гарниша.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A dramatic set of 5 identical heavy-base crystal 50 ml shot glasses arranged cleanly in a sleek gentle arc on a dark obsidian-mahogany satin-gloss bar tabletop, without ice and without garnish. Each shot displays sharp, unmixed layered precision: crystal-clear Sambuca at the bottom, creamy velvety beige Baileys in the middle, glowing emerald-green Absinthe floating on top, with vivid ruby-red grenadine droplets plunging dramatically down through the cream layer like a crimson mushroom cloud. Razor-sharp studio rim lighting and warm backlighting make the emerald, cream, and ruby layers pop vividly. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar shot.
```

### 1.28. `shots_nagasaki` — Шоты Нагасаки
- **Target:** `./assets/photos/drinks/shots_nagasaki.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Сет 5 стопок × 50 мл (`250 мл`) · Безо льда · Слои (Текила, дынный ликёр, пюре лимона — строго слоями без шейка) · Гарниш: без гарниша.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A dramatic set of 5 identical heavy-base crystal 50 ml shot glasses arranged cleanly in a sleek gentle arc on a dark obsidian-mahogany satin-gloss bar tabletop, without ice and without garnish. Each shot showcases crisp, vivid unmixed layered perfection: bright glowing emerald-green melon liqueur, luminous sunny yellow lemon puree, and crystal-clear silver tequila glistening brightly. Focused studio backlighting ignites the emerald and citrus layers like glowing jewels against the dark background. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```

---

## Раздел 2. Настойки (23 позиции)

### 2.1. `tinct_set_5` — Набор из 5 авторских настоек
- **Target:** `./assets/photos/drinks/tinct_set_5.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Сет 5 стопок × 50 мл (`250 мл`) · Рюмка 50 мл · Безо льда, охлаждённые.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A stunning flight of 5 identical heavy-base crystal 50 ml shot glasses arranged in a sleek slight arc on a dark obsidian-mahogany satin-gloss bar tabletop, each glass lightly misted with icy condensation. The five chilled artisanal tinctures glow like cut gemstones under focused backlighting: deep ruby-crimson raspberry, radiant sunny citrus-gold, vivid emerald kiwi, rich velvet indigo blueberry, and silky opaque salted caramel cream. Crisp rim highlights, soft warm reflections on the dark bar surface. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury tasting presentation.
```

### 2.2. `tinct_pomegranate` — Настойка Гранат / апельсин
- **Target:** `./assets/photos/drinks/tinct_pomegranate.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Авторская фруктово-цитрусовая настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass lightly misted with icy chilled condensation, filled with a radiant ruby-garnet pomegranate and blood-orange infused craft tincture glowing richly like liquid ruby under studio backlighting. Subtle glint of orange zest oil on the meniscus, crisp crystal reflections on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```

### 2.3. `tinct_citrus` — Настойка Цитрус
- **Target:** `./assets/photos/drinks/tinct_citrus.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Яркая авторская цитрусовая настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass misted with crisp icy condensation, filled with a vibrant luminous golden-sunshine citrus craft tincture glowing like liquid amber-citrine under focused studio backlighting. Razor-sharp glass rim highlights, warm golden mirror reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar shot.
```

### 2.4. `tinct_peach` — Настойка Персик
- **Target:** `./assets/photos/drinks/tinct_peach.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Мягкая авторская настойка со спелым персиком.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass coated in delicate chilled condensation mist, filled with a velvety glowing warm peach-apricot nectar craft tincture radiating soft golden-coral luminosity. Clean specular highlights on the crystal glass, soft warm reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial bar photography.
```

### 2.5. `tinct_pineapple` — Настойка Ананас
- **Target:** `./assets/photos/drinks/tinct_pineapple.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Тропическая авторская настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass beaded with icy chilled condensation, filled with a brilliant luminous tropical golden-pineapple craft tincture glowing brightly like sunlit gold under studio backlighting. Crisp rim highlights, soft warm mirror reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury beverage shot.
```

### 2.6. `tinct_kiwi` — Настойка Киви
- **Target:** `./assets/photos/drinks/tinct_kiwi.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Кисло-сладкая авторская настойка на киви.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass misted with crisp chilled condensation, filled with an electrifying vivid emerald-kiwi green craft tincture with tiny suspended natural kiwi flecks catching focused studio backlighting like glowing peridot. Sharp glass rim highlights, subtle green-gold reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial bar shot.
```

### 2.7. `tinct_currant` — Настойка Смородина
- **Target:** `./assets/photos/drinks/tinct_currant.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Насыщенная ягодная настойка из чёрной смородины.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass lightly frosted with icy chilled condensation, filled with a deeply saturated dark velvet-purple blackcurrant craft tincture glowing at the edges with intense magenta-violet ruby brilliance under backlighting. Crisp glass rim highlights, rich dark reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar photography.
```

### 2.8. `tinct_cranberry` — Настойка Клюква
- **Target:** `./assets/photos/drinks/tinct_cranberry.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Классическая терпкая клюквенная настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass beaded with icy chilled condensation, filled with a bright, crisp translucent scarlet-ruby cranberry craft tincture blazing brightly like a red diamond under focused backlighting. Razor-sharp rim highlights, warm ruby reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#7A0F2C). 85mm f/2.8 commercial beverage photography.
```

### 2.9. `tinct_raspberry` — Настойка Малина
- **Target:** `./assets/photos/drinks/tinct_raspberry.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Ароматная сладкая малиновая настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass misted with delicate chilled condensation, filled with a luscious, jewel-like bright raspberry-crimson craft tincture radiating rich berry-red luminosity under studio backlighting. Clean crystal highlights, soft crimson mirror reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#7A0F2C). 85mm f/2.8 luxury bar shot.
```

### 2.10. `tinct_blueberry` — Настойка Черника / голубика
- **Target:** `./assets/photos/drinks/tinct_blueberry.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Лесная ягодная авторская настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass misted with fine icy condensation, filled with a rich, mysterious deep indigo-violet blueberry craft tincture glowing with velvety purple-sapphire edge highlights under studio backlighting. Sharp crystal highlights, soft reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```

### 2.11. `tinct_strawberry` — Настойка Клубника
- **Target:** `./assets/photos/drinks/tinct_strawberry.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Сладкая клубничная авторская настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass beaded with chilled condensation droplets, filled with a seductive, vibrant ripe-strawberry coral-red craft tincture glowing warmly under focused backlighting. Crisp glass rim highlights, soft warm reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar shot.
```

### 2.12. `tinct_mulled` — Настойка Глинтвейн
- **Target:** `./assets/photos/drinks/tinct_mulled.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Пряная авторская настойка со специями.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass filled with a deeply rich, spiced dark garnet-burgundy mulled-wine craft tincture glowing with warm spiced ruby-amber highlights under focused studio backlighting. Resting cleanly beside the glass base is a tiny aromatic touch of a cinnamon stick tip and whole star anise pod on the dark surface (no clutter). Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm ruby reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#7A0F2C). 85mm f/2.8 commercial bar shot.
```

### 2.13. `tinct_salted_caramel` — Настойка Солёная карамель
- **Target:** `./assets/photos/drinks/tinct_salted_caramel.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Сливочно-карамельная десертная настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass lightly chilled, filled with an ultra-luxurious, creamy opaque golden-toffee salted caramel craft liqueur tincture with a silky glossy sheen and subtle warm amber rim light. A whisper of crisp specular highlight on the glass rim, soft warm mirror reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 decadent dessert-bar photography.
```

### 2.14. `tinct_coffee` — Настойка Кофе
- **Target:** `./assets/photos/drinks/tinct_coffee.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Бодрящая кофейная авторская настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass lightly chilled with delicate condensation mist, filled with a bold, glossy dark espresso-mahogany coffee craft tincture glowing with warm roasted-amber edge highlights under studio rim lighting. Optionally two glistening roasted coffee beans resting neatly at the base on the dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar shot.
```

### 2.15. `tinct_milka` — Настойка Милка
- **Target:** `./assets/photos/drinks/tinct_milka.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Мягкая сливочно-шоколадная настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass lightly chilled, filled with a decadent, velvety smooth creamy milk-chocolate liqueur tincture with a rich satin sheen and warm cocoa-gold studio highlights. Crisp rim light along the crystal edge, soft chocolate-warm reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```

### 2.16. `tinct_barbie` — Настойка Барби
- **Target:** `./assets/photos/drinks/tinct_barbie.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Яркая десертная розовая настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass lightly chilled, filled with a provocative, ultra-smooth creamy vibrant bubblegum-rose pink dessert craft tincture with a glossy satin finish and luminous pearl-pink highlights. Crisp studio rim lighting along the crystal glass, soft pink mirror reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 bold luxury bar photography.
```

### 2.17. `tinct_limoncello` — Настойка Кремовый лимончелло
- **Target:** `./assets/photos/drinks/tinct_limoncello.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Нежный цитрусово-сливочный лимончелло.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass coated in frosty icy condensation, filled with a luscious, silky opaque pastel lemon-cream limoncello craft tincture glowing with bright sunny citrus-ivory radiance. Razor-sharp rim highlights on the frosted glass, soft warm reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury Italian-bar shot.
```

### 2.18. `sp_tinct_lemon` — Домашняя лимонная
- **Target:** `./assets/photos/drinks/sp_tinct_lemon.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Фирменная домашняя лимонная настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass misted with frosty icy condensation, filled with a bright, glowing cloudy-gold house-crafted lemon zest tincture bursting with crisp citrus luminescence under studio backlighting. Subtle twist of fresh yellow lemon zest perched delicately on the rim (or crisp pure frosted pour). Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a bright golden reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury bar photography.
```

### 2.19. `sp_tinct_lecho` — Лечо по-домашнему
- **Target:** `./assets/photos/drinks/sp_tinct_lecho.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Пряная гастрономическая домашняя настойка с перцем и томатом.

```text
Ultra-appetizing luxury gastronomic bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass lightly chilled with crisp condensation, filled with a bold, glowing fiery tomato-and-sweet-bell-pepper red-amber savory house tincture with tiny flecks of cracked black pepper and herbs glistening inside under dramatic studio backlighting. Crisp crystal rim light, rich warm red-amber reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#7A0F2C). 85mm f/2.8 provocative culinary-bar shot.
```

### 2.20. `sp_tinct_honey` — Медовая домашняя
- **Target:** `./assets/photos/drinks/sp_tinct_honey.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Рюмка 50 мл · Безо льда · Тёплая медовая домашняя настойка.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek heavy-base crystal 50 ml shot glass lightly chilled, filled with a rich, luminous deep golden-amber house honey tincture glowing warmly like liquid wildflower honey under focused studio backlighting. Razor-sharp crystal highlights, warm golden mirror reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```

### 2.21. `sp_gastronom_1` — Гастроном купаж №1 классический *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_gastronom_1.webp`
- **Target:** `./assets/photos/bottles/sp_gastronom_1.webp`
- **Стандарт тренажёра:** Рюмка 50 мл · 40% · Охлаждённой, универсальный классический купаж.

```text
Using the exact bottle shape, cap, label design, artwork, and typography from the reference image sp_gastronom_1.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a chilled heavy-base crystal 50 ml shot glass filled with crystal-clear Gastronom №1 tincture. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a subtle warm crimson-burgundy radial glow (#6E0E28) behind the bottle and glass. Add crisp studio rim lighting carving out the glass contours, subtle chilled condensation mist on both bottle and shot glass, and a soft mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 2.22. `sp_gastronom_4` — Гастроном купаж №4 к рыбным блюдам *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_gastronom_4.webp`
- **Target:** `./assets/photos/bottles/sp_gastronom_4.webp`
- **Стандарт тренажёра:** Рюмка 50 мл · 40% · Охлаждённой, цитрус/кориандр/травы к рыбе.

```text
Using the exact bottle shape, cap, label design, artwork, and typography from the reference image sp_gastronom_4.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a chilled heavy-base crystal 50 ml shot glass filled with crisp crystal-clear citrus-herbal Gastronom №4 tincture. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a subtle warm crimson-burgundy radial glow (#6E0E28) behind the bottle and glass. Add crisp studio rim lighting carving out the glass silhouettes, subtle chilled condensation mist, and a soft mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 2.23. `sp_gastronom_7` — Гастроном купаж №7 к мясным блюдам *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_gastronom_7.webp`
- **Target:** `./assets/photos/bottles/sp_gastronom_7.webp`
- **Стандарт тренажёра:** Рюмка 50 мл · 40% · Охлаждённой, пряный купаж с перцем к мясу.

```text
Using the exact bottle shape, cap, label design, artwork, and typography from the reference image sp_gastronom_7.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a chilled heavy-base crystal 50 ml shot glass filled with luminous warm spiced Gastronom №7 tincture. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a subtle warm crimson-burgundy radial glow (#6E0E28) behind the bottle and glass. Add dramatic studio rim lighting, subtle chilled condensation mist, and a soft mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

---

## Раздел 3. Пиво (6 позиций — перегенерация по фото)

### 3.1. `beer_stella` — Stella Artois 5% *(разливное · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/beer_stella.webp`
- **Target:** `./assets/photos/bottles/beer_stella.webp`
- **Стандарт тренажёра:** Разливное `300 / 500 мл` · Фирменный кубок / пивной бокал · Светлый бельгийский пилснер `5%`.

```text
Using the brand identity and authentic Stella Artois logo from the reference image beer_stella.webp, generate a mouthwatering luxury bar pour of draft Stella Artois 5% in its iconic stemmed crystal beer chalice glass (500 ml), overflowing slightly at the top with a dense, snowy-white creamy foam collar and fine golden carbonation bubbles rising through the crystal-clear pale gold Belgian pilsner. Heavy frosty chilled condensation droplets bead across the glass chalice, catching crisp studio rim lighting and warm golden backlighting. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm golden mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial glow (#6E0E28) behind the chalice. 1:1 square centered composition, 85mm f/2.8 commercial beer photography.
```

### 3.2. `beer_amberweiss` — AmberWeiss 5,3% *(разливное · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/beer_amberweiss.webp`
- **Target:** `./assets/photos/bottles/beer_amberweiss.webp`
- **Стандарт тренажёра:** Разливное `300 / 500 мл` · Пшеничный высокий бокал · Пшеничное нефильтрованное `5,3%`.

```text
Using the brand identity and authentic AmberWeiss styling from the reference image beer_amberweiss.webp, generate a seductive luxury bar pour of draft AmberWeiss 5.3% in a tall curved crystal wheat-beer Weizen glass (500 ml), filled with hazy luminous golden-amber unfiltered wheat beer and crowned with a towering, thick velvety cream-white foam head. Crisp cold condensation droplets cling to the tall glass, illuminated by dramatic studio rim highlights and warm amber backlighting making the hazy wheat beer glow richly. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm amber reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 1:1 square centered composition, 85mm f/2.8 commercial beer photography.
```

### 3.3. `beer_khamovniki` — Хамовники 4,5% *(разливное · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/beer_khamovniki.webp`
- **Target:** `./assets/photos/bottles/beer_khamovniki.webp`
- **Стандарт тренажёра:** Разливное `300 / 500 мл` · Пинта / пивной бокал · Светлый классический лагер `4,5%`.

```text
Using the brand identity and authentic Khamovniki styling from the reference image beer_khamovniki.webp, generate an irresistible luxury bar pour of draft Khamovniki 4.5% in a tall sleek crystal pilsner pint glass (500 ml), filled with radiant crystal-clear golden-straw classic lager teeming with rising micro-bubbles and crowned with a thick, crisp snowy-white foam head. Cold chilled condensation droplets glisten down the glass, lit by sharp studio rim highlights and warm golden backlighting. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 1:1 square centered composition, 85mm f/2.8 commercial beer photography.
```

### 3.4. `beer_stella_na` — Stella Artois б/а *(бутылочное · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/beer_stella_na.webp`
- **Target:** `./assets/photos/bottles/beer_stella_na.webp`
- **Стандарт тренажёра:** Бутылка `0,44 л` + пивной бокал · `0,0%` безалкогольный светлый лагер.

```text
Using the exact bottle shape, cap, foil, label design, and typography from the reference image beer_stella_na.webp, seamlessly restyle and place the ice-cold condensation-beaded bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a poured Stella Artois stemmed crystal chalice filled with crisp pale gold non-alcoholic lager and a lush snowy-white foam head. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a subtle warm crimson-burgundy radial glow (#6E0E28) behind the bottle and glass. Crisp studio rim lighting, glowing amber liquid refraction, soft mirror reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury beverage photography.
```

### 3.5. `beer_pabst` — Пабст Блю Риббон Бест Селект 4,6% *(бутылочное · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/beer_pabst.webp`
- **Target:** `./assets/photos/bottles/beer_pabst.webp`
- **Стандарт тренажёра:** Бутылка / банка `0,44 л` + пинта / пивной бокал · Американский светлый лагер `4,6%`.

```text
Using the exact container shape, cap/lid, label design, artwork, and typography from the reference image beer_pabst.webp, seamlessly restyle and place the frosty condensation-beaded Pabst Blue Ribbon vessel upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a classic chilled crystal pint glass filled with crisp pale gold American lager, rising carbonation bubbles, and a bright white foam collar. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28) behind the drink. Dramatic studio rim lighting and soft mirror reflection on the dark bar surface. Preserve 100% authentic branding, 1:1 square centered composition, 85mm f/2.8 commercial beer photography.
```

### 3.6. `beer_cherry_ale` — Вишнёвый эль 4,5% *(бутылочное · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/beer_cherry_ale.webp`
- **Target:** `./assets/photos/bottles/beer_cherry_ale.webp`
- **Стандарт тренажёра:** Бутылка `330 мл` + пивной бокал / тюльпан · Фруктовый вишнёвый эль `4,5%`.

```text
Using the exact bottle shape, cap, label design, artwork, and typography from the reference image beer_cherry_ale.webp, seamlessly restyle and place the chilled condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a crystal tulip beer glass filled with luscious glowing ruby-cherry red fruit ale topped with a delicate blush-pink creamy foam collar. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#7A0F2C) that ignites the ruby ale like liquid garnet. Crisp studio rim lighting, soft ruby mirror reflection on the dark tabletop. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury beer photography.
```

---

## Раздел 4. Вино и игристое (12 позиций — перегенерация по фото)

### 4.1. `wine_bourgeois` — Буржуа *(бокал 150 мл / бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_bourgeois.webp`
- **Target:** `./assets/photos/bottles/wine_bourgeois.webp`
- **Стандарт тренажёра:** Флюте · `6–8 °C` · Игристое (брют / полусладкое).

```text
Using the exact sparkling wine bottle shape, foil, label design, and typography from the reference image wine_bourgeois.webp, seamlessly restyle and place the chilled condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a tall slender crystal champagne flute filled with sparkling pale straw-gold wine alive with crisp rising streams of fine effervescent bubbles. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28) behind the bottle and flute. Crisp studio rim highlights on glass and gold foil, soft mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

### 4.2. `wine_black_sea` — Блэк Си Коллекшн *(бокал 150 мл / бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_black_sea.webp`
- **Target:** `./assets/photos/bottles/wine_black_sea.webp`
- **Стандарт тренажёра:** Флюте · `6–8 °C` · Игристое (брют / полусладкое).

```text
Using the exact sparkling wine bottle shape, foil, label design, and typography from the reference image wine_black_sea.webp, seamlessly restyle and place the chilled condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a tall slender crystal champagne flute filled with radiant pale gold sparkling wine teeming with delicate rising perlage bubbles. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28) behind the silhouette. Dramatic rim lighting, chilled condensation sheen, soft mirror reflection on the dark bar tabletop. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

### 4.3. `wine_prosecco` — Просекко Фиорино д'Оро *(только бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_prosecco.webp`
- **Target:** `./assets/photos/bottles/wine_prosecco.webp`
- **Стандарт тренажёра:** Только бутылка (в паре с флюте для атмосферы, `6–8 °C`) · Италия, сухое игристое (Глера).

```text
Using the exact Prosecco bottle shape, foil, label design, and typography from the reference image wine_prosecco.webp, seamlessly restyle and place the chilled condensation-beaded bottle upright as the commanding hero on a sleek dark obsidian-mahogany satin-gloss bar tabletop, flanked subtly beside its base by an elegant slender crystal champagne flute filled with sparkling pale diamond-gold Prosecco showing fine rising bubbles. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Razor-sharp studio rim highlights carving out the bottle silhouette, soft mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury Italian wine photography.
```

### 4.4. `wine_taman_blanc_dry` — Шато Тамань Селект Блан (сухое) *(бокал 150 мл / бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_taman_blanc_dry.webp`
- **Target:** `./assets/photos/bottles/wine_taman_blanc_dry.webp`
- **Стандарт тренажёра:** Винный бокал · `8–10 °C` · Белое сухое.

```text
Using the exact white wine bottle shape, capsule, label design, and typography from the reference image wine_taman_blanc_dry.webp, seamlessly restyle and place the chilled condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by an elegant stemmed crystal wine glass poured to 150 ml with crystal-clear pale straw-gold dry white wine glowing brightly under backlighting. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp rim highlights on bottle and wine glass, soft mirror reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

### 4.5. `wine_pinot_grigio` — Пино Гриджио Сант Орсола *(бокал 150 мл / бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_pinot_grigio.webp`
- **Target:** `./assets/photos/bottles/wine_pinot_grigio.webp`
- **Стандарт тренажёра:** Винный бокал · `8–10 °C` · Италия, белое сухое.

```text
Using the exact wine bottle shape, capsule, label design, and typography from the reference image wine_pinot_grigio.webp, seamlessly restyle and place the chilled condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by an elegant stemmed crystal wine glass filled with crisp luminous pale platinum-gold Pinot Grigio glowing cleanly under studio backlighting. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Razor-sharp studio rim lighting, chilled mist on the glass, soft mirror reflection on the dark bar tabletop. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury Italian wine photography.
```

### 4.6. `wine_catatua` — Кататуа Бранко Виньо Верде *(только бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_catatua.webp`
- **Target:** `./assets/photos/bottles/wine_catatua.webp`
- **Стандарт тренажёра:** Только бутылка (Винный бокал, `8–10 °C`) · Португалия, белое сухое.

```text
Using the exact wine bottle shape, cap, label design, artwork, and typography from the reference image wine_catatua.webp, seamlessly restyle and place the chilled condensation-beaded bottle upright as the commanding hero on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly beside its base by a sleek stemmed crystal wine glass filled with crisp pale lemon-green Vinho Verde showing subtle delicate micro-spritz bubbles. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Sharp studio rim lighting, chilled glass mist, soft mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

### 4.7. `wine_sturmwolken` — Штурмволкен Пфальц Рислинг *(только бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_sturmwolken.webp`
- **Target:** `./assets/photos/bottles/wine_sturmwolken.webp`
- **Стандарт тренажёра:** Только бутылка (Винный бокал, `8–10 °C`) · Германия, белое сухое.

```text
Using the exact tall slender Riesling bottle shape, capsule, label design, and typography from the reference image wine_sturmwolken.webp, seamlessly restyle and place the chilled condensation-misted bottle upright as the commanding hero on a sleek dark obsidian-mahogany satin-gloss bar tabletop, flanked subtly beside its base by a stemmed crystal wine glass filled with luminous pale golden-lime Riesling catching studio backlighting. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp rim highlights carving out the tall bottle neck, soft mirror reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

### 4.8. `wine_tarapaca_sb` — Тарапака Совиньон Блан *(только бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_tarapaca_sb.webp`
- **Target:** `./assets/photos/bottles/wine_tarapaca_sb.webp`
- **Стандарт тренажёра:** Только бутылка (Винный бокал, `8–10 °C`) · Чили, белое сухое.

```text
Using the exact wine bottle shape, capsule, label design, and typography from the reference image wine_tarapaca_sb.webp, seamlessly restyle and place the chilled condensation-misted bottle upright as the commanding hero on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly beside its base by a stemmed crystal wine glass filled with radiant pale golden-green Sauvignon Blanc glowing crisply under backlighting. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Sharp studio rim lighting, chilled mist, soft mirror reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

### 4.9. `wine_taman_blanc_semi` — Шато Тамань Селект Блан (полусладкое) *(бокал 150 мл / бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_taman_blanc_semi.webp`
- **Target:** `./assets/photos/bottles/wine_taman_blanc_semi.webp`
- **Стандарт тренажёра:** Винный бокал · `8–10 °C` · Белое полусладкое.

```text
Using the exact white wine bottle shape, capsule, label design, and typography from the reference image wine_taman_blanc_semi.webp, seamlessly restyle and place the chilled condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by an elegant stemmed crystal wine glass poured to 150 ml with luminous warm honey-straw semi-sweet white wine glowing softly under backlighting. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp rim highlights, chilled mist, soft mirror reflection on the dark bar tabletop. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

### 4.10. `wine_taman_rouge_dry` — Шато Тамань Селект Руж (сухое) *(бокал 150 мл / бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_taman_rouge_dry.webp`
- **Target:** `./assets/photos/bottles/wine_taman_rouge_dry.webp`
- **Стандарт тренажёра:** Винный бокал · `16–18 °C` (без конденсата) · Красное сухое.

```text
Using the exact red wine bottle shape, capsule, label design, and typography from the reference image wine_taman_rouge_dry.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by an elegant large-bowl stemmed crystal red-wine glass poured to 150 ml with deeply saturated, jewel-like ruby-garnet dry red wine glowing richly at the edges under focused backlighting (no frost or condensation, cellar temperature). Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#7A0F2C). Crisp rim lighting, rich ruby mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

### 4.11. `wine_tarapaca_cs` — Каберне Совиньон Тарапака *(только бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_tarapaca_cs.webp`
- **Target:** `./assets/photos/bottles/wine_tarapaca_cs.webp`
- **Стандарт тренажёра:** Только бутылка (Винный бокал, `16–18 °C`, без конденсата) · Чили, красное сухое.

```text
Using the exact wine bottle shape, capsule, embossed crest/label design, and typography from the reference image wine_tarapaca_cs.webp, seamlessly restyle and place the bottle upright as the commanding hero on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly beside its base by a large-bowl crystal Cabernet wine glass filled with full-bodied, velvety deep ruby-crimson red wine glowing darkly with jewel-toned edges under backlighting (cellar temperature, no condensation). Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#7A0F2C). Dramatic studio rim lighting, rich crimson reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

### 4.12. `wine_taman_rouge_semi` — Шато Тамань Селект Руж (полусладкое) *(бокал 150 мл / бутылка 750 мл · регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/wine_taman_rouge_semi.webp`
- **Target:** `./assets/photos/bottles/wine_taman_rouge_semi.webp`
- **Стандарт тренажёра:** Винный бокал · `14–16 °C` · Красное полусладкое.

```text
Using the exact red wine bottle shape, capsule, label design, and typography from the reference image wine_taman_rouge_semi.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a stemmed crystal wine glass poured to 150 ml with lush, glowing berry-ruby semi-sweet red wine illuminated from behind to reveal rich garnet-magenta depth. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#7A0F2C). Sharp studio rim lighting, warm ruby reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury wine photography.
```

---

## Раздел 5. Крепкий алкоголь, вермуты, ликёры и биттеры (28 позиций — перегенерация по фото)

### 5.1. `sp_glengarry` — Гленгерри *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_glengarry.webp`
- **Target:** `./assets/photos/bottles/sp_glengarry.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или со льдом · Шотландия (`40%`).

```text
Using the exact bottle shape, cap, label design, and typography from the reference image sp_glengarry.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base faceted crystal rocks glass poured with 50 ml of glowing golden-amber Scotch whisky over crystal-clear ice cubes. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Sharp studio rim lighting, warm amber reflections across crystal facets and dark tabletop. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.2. `sp_ballantines` — Баллантайнс *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_ballantines.webp`
- **Target:** `./assets/photos/bottles/sp_ballantines.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или со льдом · Шотландия (`40%`).

```text
Using the exact iconic square-shouldered dark bottle shape, cap, label crest, and typography from the reference image sp_ballantines.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass poured with 50 ml of radiant honey-gold Scotch whisky over clear ice cubes. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp studio rim highlights, soft warm mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.3. `sp_jim_beam` — Джим Бим *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_jim_beam.webp`
- **Target:** `./assets/photos/bottles/sp_jim_beam.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или со льдом · США, бурбон (`40%`).

```text
Using the exact square bottle shape, cap, white label design, and typography from the reference image sp_jim_beam.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass poured with 50 ml of rich glowing caramel-amber Kentucky bourbon over crystal-clear ice cubes. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Razor-sharp studio rim lighting carving out the glass and ice, warm amber reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.4. `sp_jameson` — Джемесон *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_jameson.webp`
- **Target:** `./assets/photos/bottles/sp_jameson.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или со льдом · Ирландия (`40%`).

```text
Using the exact green glass bottle shape, cap, heritage crest label, and typography from the reference image sp_jameson.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass poured with 50 ml of luminous warm amber-gold Irish whiskey over crystal-clear ice cubes. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp rim highlights illuminating the emerald bottle glass and amber rocks glass, soft mirror reflection on the dark bar tabletop. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.5. `sp_bushmills` — Бушмилс *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_bushmills.webp`
- **Target:** `./assets/photos/bottles/sp_bushmills.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или со льдом · Ирландия (`40%`).

```text
Using the exact rectangular bottle shape, cap, label design, and typography from the reference image sp_bushmills.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass poured with 50 ml of glowing warm golden-amber Irish whiskey over clear ice cubes. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Sharp studio rim lighting, warm mirror reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.6. `sp_jack_daniels` — Джек Дениелс *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_jack_daniels.webp`
- **Target:** `./assets/photos/bottles/sp_jack_daniels.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или на крупном льду · США, теннессийский виски (`40%`).

```text
Using the exact iconic square bottle shape, black cap, black-and-white label design, and typography from the reference image sp_jack_daniels.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base faceted crystal rocks glass poured with 50 ml of deep glowing copper-amber Tennessee whiskey over one large crystal-clear ice block. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Dramatic rim lighting carving out the sharp bottle edges and ice block, rich amber reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.7. `sp_dewars_8` — Дюарс 8 лет *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_dewars_8.webp`
- **Target:** `./assets/photos/bottles/sp_dewars_8.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или на одном крупном кубе льда · Шотландия (`40%`).

```text
Using the exact bottle shape, cap, label design, and typography from the reference image sp_dewars_8.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass poured with 50 ml of rich honey-amber 8-year-old Scotch whisky over one large crystal-clear ice cube. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp studio rim highlights, warm golden mirror reflection on the dark bar tabletop. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.8. `sp_chivas_12` — Чивас Ригал 12 *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_chivas_12.webp`
- **Target:** `./assets/photos/bottles/sp_chivas_12.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или на одном крупном кубе льда · Шотландия (`40%`).

```text
Using the exact rounded luxury bottle shape, silver/gold crest label, cap, and typography from the reference image sp_chivas_12.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base diamond-faceted crystal rocks glass poured with 50 ml of radiant warm burnished-amber 12-year Scotch whisky over one large crystal-clear ice cube. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Dramatic rim lighting, rich golden mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.9. `sp_koktebel` — Коктебель 5 лет *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_koktebel.webp`
- **Target:** `./assets/photos/bottles/sp_koktebel.webp`
- **Стандарт тренажёра:** Снифтер (коньячный бокал) · `50 мл` · Строго безо льда, комнатной температуры (`18–20 °C`) · Россия (`40%`).

```text
Using the exact bottle shape, cap, label design, and typography from the reference image sp_koktebel.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a classic tulip-shaped crystal cognac snifter glass on a short stem poured with 50 ml of glowing warm mahogany-amber 5-year cognac strictly without ice (room temperature, no condensation). Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Focused studio backlighting illuminating the rich amber cognac inside the snifter, soft mirror reflection on the dark tabletop. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.10. `sp_hennessy` — Хеннеси ВС *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_hennessy.webp`
- **Target:** `./assets/photos/bottles/sp_hennessy.webp`
- **Стандарт тренажёра:** Снифтер (коньячный бокал) · `50 мл` · Безо льда, комнатной температуры · Франция (`40%`).

```text
Using the exact iconic charentaise bottle shape, embossed arms/crest, label design, and typography from the reference image sp_hennessy.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by an elegant crystal tulip cognac snifter glass on a short stem poured with 50 ml of luminous deep burnished-mahogany Hennessy VS cognac strictly without ice (room temperature, crystal clear glass without condensation). Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Razor-sharp studio rim highlights and warm amber backlighting, rich reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury cognac photography.
```

### 5.11. `sp_courvoisier` — Курвуазье ВС *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_courvoisier.webp`
- **Target:** `./assets/photos/bottles/sp_courvoisier.webp`
- **Стандарт тренажёра:** Снифтер (коньячный бокал) · `50 мл` · Безо льда, комнатной температуры · Франция (`40%`).

```text
Using the exact iconic tall Josephine-curves bottle shape, cap, gold/white label design, and typography from the reference image sp_courvoisier.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a classic crystal tulip cognac snifter glass on a short stem poured with 50 ml of glowing warm golden-mahogany Courvoisier VS cognac strictly without ice (room temperature, no condensation). Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp studio rim lighting carving out the elegant bottle silhouette, rich amber mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury cognac photography.
```

### 5.12. `sp_martini_bianco` — Мартини Бьянко *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_martini_bianco.webp`
- **Target:** `./assets/photos/bottles/sp_martini_bianco.webp`
- **Стандарт тренажёра:** Рокс со льдом + долька лимона · `50 мл` · Италия (`15%`).

```text
Using the exact bottle shape, cap, classic red-white-black Martini Bianco label, and typography from the reference image sp_martini_bianco.webp, seamlessly restyle and place the chilled condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass packed with crystal-clear ice cubes, crystal-clear pale ivory Martini Bianco vermouth, and a fresh bright yellow lemon wedge tucked in the ice. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Sharp rim lighting, chilled mist, soft mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury aperitif photography.
```

### 5.13. `sp_martini_fiero` — Мартини Фиеро *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_martini_fiero.webp`
- **Target:** `./assets/photos/bottles/sp_martini_fiero.webp`
- **Стандарт тренажёра:** Рокс со льдом + долька апельсина · `50 мл` · Италия (`14,9%`).

```text
Using the exact bottle shape, red cap, Martini Fiero label artwork, and typography from the reference image sp_martini_fiero.webp, seamlessly restyle and place the chilled condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass filled with clear ice cubes, vibrant blood-orange ruby Martini Fiero vermouth, and a juicy fresh orange slice. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Focused backlighting igniting the vivid crimson-orange glass, crisp reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury aperitif photography.
```

### 5.14. `sp_sarti_rosa` — Сарти Роза *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_sarti_rosa.webp`
- **Target:** `./assets/photos/bottles/sp_sarti_rosa.webp`
- **Стандарт тренажёра:** Винный бокал со льдом (или рокс) + долька апельсина · `50 мл` · Италия (`14%`).

```text
Using the exact bottle shape, cap, Sarti Rosa label design, and vibrant pink liquid appearance from the reference image sp_sarti_rosa.webp, seamlessly restyle and place the chilled condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by an elegant stemmed crystal wine glass filled with clear ice cubes, glowing jewel-like rose-magenta Sarti Rosa aperitif, and a fresh slice of orange. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Luminous studio backlighting, crisp rosy reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury aperitif photography.
```

### 5.15. `sp_campari` — Кампари *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_campari.webp`
- **Target:** `./assets/photos/bottles/sp_campari.webp`
- **Стандарт тренажёра:** Рокс со льдом и апельсином · `50 мл` · Италия (`25%`).

```text
Using the exact tall classic bottle shape, cap, Campari Milano label design, and typography from the reference image sp_campari.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass packed with crystal-clear ice cubes, blazing ruby-scarlet Campari bitter, and a fresh orange wedge. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#7A0F2C). Dramatic studio backlighting making the ruby bitter blaze like cut crimson crystal, warm ruby mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.16. `sp_sambuca` — Самбука *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_sambuca.webp`
- **Target:** `./assets/photos/bottles/sp_sambuca.webp`
- **Стандарт тренажёра:** Стопка / Снифтер · `50 мл` · Чистым, со льдом или с кофейными зёрнами · Италия (`38–42%`).

```text
Using the exact bottle shape, cap, label design, and typography from the reference image sp_sambuca.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a crystal 50 ml shot glass / miniature snifter filled with crystal-clear luminous Sambuca liqueur with three glossy roasted coffee beans floating delicately on the surface. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Razor-sharp studio rim lighting illuminating the clear liquid and glass contours, soft mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.17. `sp_baileys` — Бейлиз *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_baileys.webp`
- **Target:** `./assets/photos/bottles/sp_baileys.webp`
- **Стандарт тренажёра:** Рокс со льдом · `50 мл` · Охлаждённым со льдом · Ирландия (`17%`).

```text
Using the exact iconic dark bottle shape, cap, Baileys Original Irish Cream label design, and typography from the reference image sp_baileys.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass with crystal-clear ice cubes poured with 50 ml of silky, luscious creamy beige-ivory Baileys liqueur glistening under soft studio highlights. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp rim lighting, warm creamy reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury liqueur photography.
```

### 5.18. `sp_absinthe` — Абсент *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_absinthe.webp`
- **Target:** `./assets/photos/bottles/sp_absinthe.webp`
- **Стандарт тренажёра:** Стопка 50 мл · `50 мл` · Безо льда · `60–70%`.

```text
Using the exact bottle shape, cap, label design, artwork, and typography from the reference image sp_absinthe.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal 50 ml shot glass without ice filled with an electrifying, translucent glowing emerald-green absinthe radiating hypnotic depth under focused backlighting. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a subtle warm crimson-burgundy radial glow (#5E0B22). Sharp studio rim highlights, emerald reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.19. `sp_jagermeister` — Егермейстер *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_jagermeister.webp`
- **Target:** `./assets/photos/bottles/sp_jagermeister.webp`
- **Стандарт тренажёра:** Ледяная стопка 50 мл · `50 мл` · Строго максимально охлаждённым (до −18 °C) · Германия (`35%`).

```text
Using the exact iconic square dark-green glass bottle shape, orange/gold stag label, cap, and typography from the reference image sp_jagermeister.webp, seamlessly restyle and place the sub-zero frosted ice-cold bottle covered in crisp white rime frost and condensation upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a sub-zero frosted 50 ml crystal shot glass coated in icy white −18°C rime frost and filled with deep dark mahogany-herbal Jägermeister liqueur. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Razor-sharp studio rim lighting catching the ice crystals and deep amber edge glow. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.20. `sp_takamaka` — Такамака светлый *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_takamaka.webp`
- **Target:** `./assets/photos/bottles/sp_takamaka.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или со льдом · Сейшелы (`38%`).

```text
Using the exact bottle shape, cap, Takamaka white rum label design, and typography from the reference image sp_takamaka.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass with crystal-clear ice cubes poured with 50 ml of crystalline, sparkling clear Seychelles white rum. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Sharp studio rim lighting illuminating the clear glass, ice facets, and clean mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.21. `sp_captain_morgan` — Капитан Морган Тёмный *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_captain_morgan.webp`
- **Target:** `./assets/photos/bottles/sp_captain_morgan.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Чистым или со льдом · Ямайка (`40%`).

```text
Using the exact bottle shape, cap, Captain Morgan Dark Rum label artwork, and typography from the reference image sp_captain_morgan.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base faceted crystal rocks glass with clear ice cubes poured with 50 ml of rich, deeply glowing dark mahogany-caramel Jamaican dark rum. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Dramatic backlighting igniting warm copper-amber highlights inside the dark rum, rich reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.22. `sp_tequila` — Де Лос Дорадос *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_tequila.webp`
- **Target:** `./assets/photos/bottles/sp_tequila.webp`
- **Стандарт тренажёра:** Стопка 50 мл · `50 мл` · Сильвер (лайм + соль) / Голд (апельсин + корица) · Мексика (`38%`).

```text
Using the exact bottle shape, cap, De Los Dorados tequila label design, and typography from the reference image sp_tequila.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal 50 ml shot glass filled with crisp luminous tequila and one fresh green lime wedge resting neatly beside a subtle pinch of flaky sea salt on the dark bar surface. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp studio rim highlights, chilled speculars, soft reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.23. `sp_sherlock` — Шерлок *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_sherlock.webp`
- **Target:** `./assets/photos/bottles/sp_sherlock.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Со льдом или чистым · Россия (`40%`).

```text
Using the exact bottle shape, cap, label design, and typography from the reference image sp_sherlock.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base crystal rocks glass packed with crystal-clear ice cubes and 50 ml of razor-sharp transparent botanical gin. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp studio rim highlights carving out the glass silhouette and ice facets, clean reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.24. `sp_beefeater` — Бифитер *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_beefeater.webp`
- **Target:** `./assets/photos/bottles/sp_beefeater.webp`
- **Стандарт тренажёра:** Рокс · `50 мл` · Со льдом или чистым · Великобритания (`40%`).

```text
Using the exact iconic square-shouldered clear bottle shape, red cap, Beefeater London Dry Gin label design, and typography from the reference image sp_beefeater.webp, seamlessly restyle and place the bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a heavy-base faceted crystal rocks glass packed with crystal-clear ice cubes and 50 ml of crystalline London dry gin. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Sharp studio rim lighting, crystalline ice refraction, clean mirror reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.25. `sp_tundra` — Тундра *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_tundra.webp`
- **Target:** `./assets/photos/bottles/sp_tundra.webp`
- **Стандарт тренажёра:** Рюмка 50 мл · `50 мл` · Хорошо охлаждённой (`6–8 °C`) · Россия (`40%`).

```text
Using the exact bottle shape, cap, Tundra vodka label design, and typography from the reference image sp_tundra.webp, seamlessly restyle and place the icy condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a chilled frosty crystal 50 ml vodka shot glass beaded with fine cold condensation and filled with pure crystalline vodka. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Razor-sharp rim lighting illuminating the frosted glass and crystalline liquid, soft mirror reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.26. `sp_five_lakes` — Пять озёр *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_five_lakes.webp`
- **Target:** `./assets/photos/bottles/sp_five_lakes.webp`
- **Стандарт тренажёра:** Рюмка 50 мл · `50 мл` · Хорошо охлаждённой (`6–8 °C`) · Россия (`40%`).

```text
Using the exact blue-tinted bottle shape, cap, Five Lakes vodka label design, and typography from the reference image sp_five_lakes.webp, seamlessly restyle and place the icy condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a chilled frosty crystal 50 ml vodka shot glass beaded with icy condensation droplets and filled with pure crystalline vodka. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Crisp studio rim highlights, cold glass speculars, clean mirror reflection on the dark bar tabletop. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.27. `sp_white_birch` — Белая берёзка *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_white_birch.webp`
- **Target:** `./assets/photos/bottles/sp_white_birch.webp`
- **Стандарт тренажёра:** Рюмка 50 мл · `50 мл` · Хорошо охлаждённой (`6–8 °C`) · Россия (`40%`).

```text
Using the exact tall frosted/clear bottle shape, birch-bark motif label design, cap, and typography from the reference image sp_white_birch.webp, seamlessly restyle and place the icy condensation-misted bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a chilled frosty crystal 50 ml vodka shot glass coated in delicate cold condensation and filled with pure crystalline vodka. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Sharp studio rim lighting, crisp icy highlights, soft reflection on the dark surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

### 5.28. `sp_finlandia` — Финляндия *(регенерация по фото)*
- **Source Reference:** `./assets/photos/bottles/sp_finlandia.webp`
- **Target:** `./assets/photos/bottles/sp_finlandia.webp`
- **Стандарт тренажёра:** Рюмка 50 мл · `50 мл` · Хорошо охлаждённой (`6–8 °C`) · Финляндия (`40%`).

```text
Using the exact iconic sculpted glacial-ice bottle shape, cap, Finlandia vodka label design, and typography from the reference image sp_finlandia.webp, seamlessly restyle and place the icy condensation-beaded bottle upright on a sleek dark obsidian-mahogany satin-gloss bar tabletop, accompanied cleanly right beside its base by a sub-zero frosted crystal 50 ml vodka shot glass beaded with icy condensation and filled with crystalline Finlandia vodka. Replace the plain white cutout background completely with a seamless deep nocturnal obsidian-burgundy studio backdrop (#090406) featuring a warm crimson-burgundy radial glow (#6E0E28). Dramatic rim lighting carving out the sculpted ice bottle textures, crisp mirror reflection on the dark bar surface. Preserve 100% authentic label identity, 1:1 square centered composition, 85mm f/2.8 luxury spirits photography.
```

---

## Раздел 6. Безалкогольные коктейли и прохладительные (10 позиций)

### 6.1. `na_lemonade` — Лимонад
- **Target:** `./assets/photos/drinks/na_lemonade.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Хайбол `400 мл` / Графин `1 л` · Полный бокал льда · Гарниш: цитрус / мята по вкусу.

```text
Ultra-appetizing luxury beverage photography, 1:1 square centered composition. A tall sleek crystal highball glass (400 ml) packed with crystal-clear ice cubes, filled with a radiant, jewel-like sparkling passionfruit-citrus craft lemonade glowing in vibrant golden-amber and ruby-berry sunset tones with fine fizzy bubbles and heavy chilled condensation droplets on the exterior glass. Garnished inside and at the rim with fresh juicy orange and lemon wheels plus a vibrant, dewy sprig of fresh green mint. Focused studio backlighting ignites the glowing fruit lemonade and ice facets. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm golden reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```

### 6.2. `na_aperol_spritz` — Апероль Спритц б/а
- **Target:** `./assets/photos/drinks/na_aperol_spritz.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Винный бокал · `260 мл` · Полный бокал льда · Гарниш: долька апельсина.

```text
Ultra-appetizing luxury non-alcoholic cocktail photography, 1:1 square centered composition. A large, thin-walled crystal wine glass on a tall slender stem, packed with crystal-clear ice cubes and filled with a vibrant, luminous sunset-orange non-alcoholic Aperol Spritz alive with crisp sparkling bubbles and chilled micro-condensation droplets on the bowl. Garnished with a fresh juicy half-wheel slice of orange tucked inside the rim. Dramatic backlighting sets the glowing citrus-orange spritz ablaze like liquid sun. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm orange reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage shot.
```

### 6.3. `na_mojito` — Мохито б/а
- **Target:** `./assets/photos/drinks/na_mojito.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Хайбол · `400 мл` · Много льда · Гарниш: свежая мята и лайм.

```text
Ultra-appetizing luxury non-alcoholic cocktail photography, 1:1 square centered composition. A tall sleek crystal highball glass packed full with crystal-clear cubed and cracked ice, filled with a crisp, effervescent crystal-clear Virgin Mojito bursting with vibrant emerald-green mint leaves, muddled fresh lime wedges suspended in ice, and lively soda bubbles. Crowned at the top with a lush, dewy sprig of fresh green mint and a crisp green lime wheel, with cold condensation droplets running down the glass. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a crisp cool reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial glow (#5E0B22). 85mm f/2.8 commercial beverage photography.
```

### 6.4. `na_sunrise` — Санрайз б/а
- **Target:** `./assets/photos/drinks/na_sunrise.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Хайбол · `260 мл` · Полный бокал льда · Гарниш: долька апельсина · Слоистый градиент «рассвет» (гранат + апельсин).

```text
Ultra-appetizing luxury non-alcoholic cocktail photography, 1:1 square centered composition. A tall sleek crystal highball glass packed with glistening crystal-clear ice cubes, showcasing a breathtaking unmixed Virgin Sunrise layered gradient transitioning smoothly from deep fiery ruby-grenadine crimson at the bottom through glowing tangerine to luminous sunny orange at the top. Garnished cleanly with a fresh juicy orange wedge on the rim, with chilled condensation droplets glistening down the glass. Studio backlighting makes the crimson-to-gold gradient blaze dramatically. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm red-gold reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 editorial beverage shot.
```

### 6.5. `soft_mors` — Морс
- **Target:** `./assets/photos/drinks/soft_mors.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Хайбол `200 мл` / Графин `1 л` · Охлаждённый ягодный морс.

```text
Ultra-appetizing luxury beverage photography, 1:1 square centered composition. A sleek crystal highball glass coated in delicate chilled condensation mist, filled with a deeply saturated, jewel-like ruby-crimson craft cranberry and wild berry mors glowing vibrantly under focused studio backlighting. Crisp rim highlights carving out the glass silhouette, rich ruby mirror reflection on a sleek dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#7A0F2C). 85mm f/2.8 luxury restaurant beverage shot.
```

### 6.6. `soft_juice` — Сок
- **Target:** `./assets/photos/drinks/soft_juice.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Хайбол `200 мл` / Графин `1 л` · Яблоко / вишня / апельсин / томатный.

```text
Ultra-appetizing luxury beverage photography, 1:1 square centered composition. A sleek crystal highball glass coated in cool micro-condensation mist, filled with rich, vibrant freshly pressed glowing golden-tangerine orange juice radiating bright natural vitality under warm studio backlighting, garnished subtly with a crisp fresh orange twist on the rim. Razor-sharp rim highlights, warm golden mirror reflection on a sleek dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```

### 6.7. `soft_water` — Минеральная вода
- **Target:** `./assets/photos/drinks/soft_water.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Стеклянная бутылка `330 мл` + хайбол · С газом или без газа, со льдом/без.

```text
Ultra-appetizing luxury beverage photography, 1:1 square centered composition. A sleek, unbranded minimalist clear 330 ml premium glass mineral water bottle beaded with crisp cold condensation droplets standing upright beside a heavy-base crystal highball glass filled with sparkling crystalline mineral water, crisp rising micro-bubbles, and crystal-clear ice cubes. Razor-sharp studio rim lighting makes the chilled water bottle and diamond-like glass sparkle cleanly against the dark setting. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a clean silver-white mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial glow (#5E0B22). 85mm f/2.8 commercial beverage photography.
```

### 6.8. `soft_cola` — Кока-кола
- **Target:** `./assets/photos/drinks/soft_cola.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Хайбол со льдом (и опциональной долькой лимона) · `330 мл`.

```text
Ultra-appetizing luxury beverage photography, 1:1 square centered composition. A sleek tall crystal highball glass packed with glistening crystal-clear ice cubes, filled with sparkling dark mahogany-caramel Coca-Cola alive with crisp rising fizzy bubbles and glowing warm amber highlights piercing through the ice edges, garnished with one fresh yellow lemon wedge on the rim and heavy ice-cold condensation droplets running down the glass. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a warm caramel reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```

### 6.9. `soft_tonic` — Тоник
- **Target:** `./assets/photos/drinks/soft_tonic.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Хайбол со льдом · `330 мл` · Освежающий хинный тоник.

```text
Ultra-appetizing luxury beverage photography, 1:1 square centered composition. A tall sleek crystal highball glass packed with crystal-clear ice cubes, filled with razor-sharp crystalline Indian tonic water bursting with delicate shimmering effervescent bubbles, subtle cool quinine clarity, and cold condensation droplets glistening on the exterior glass, accented with a crisp fresh lime wheel tucked into the ice. Focused rim lighting turns the ice and bubbles into luminous crystal sparkles. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a clean reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial glow (#5E0B22). 85mm f/2.8 luxury bar photography.
```

### 6.10. `soft_adrenaline` — Адреналин
- **Target:** `./assets/photos/drinks/soft_adrenaline.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Подача в банке или хайбол со льдом.

```text
Ultra-appetizing luxury beverage photography, 1:1 square centered composition. A frosty chilled matte-black energy drink aluminum can (no readable logo text) beaded heavily with cold condensation droplets standing upright right beside a sleek crystal highball glass packed with crystal-clear ice cubes and filled with glowing electric amber-gold energy drink sparkling intensely with crisp fizzy bubbles. Dramatic studio rim lighting carves out the sleek can silhouette and ignites the luminous golden liquid. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm gold reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage shot.
```

---

## Раздел 7. Кофе (6 позиций)

### 7.1. `coffee_espresso` — Эспрессо
- **Target:** `./assets/photos/drinks/coffee_espresso.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Демитассе (чашка эспрессо) · `30–35 мл` · Концентрированный шот с плотной золотистой крема.

```text
Ultra-appetizing luxury specialty coffee photography, 1:1 square centered composition. A sleek matte-obsidian dark ceramic espresso demitasse cup resting on a matching dark saucer, filled with a fresh 35 ml double-rich espresso shot crowned with a thick, velvety tiger-striped hazelnut-gold crema glistening warmly. A delicate translucent curl of hot aromatic steam rises gently above the cup. Focused warm studio rim lighting highlights the ceramic curve and rich golden crema texture. Seated on a sleek dark obsidian-mahogany satin-gloss bar tabletop with a soft reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury cafe editorial shot.
```

### 7.2. `coffee_americano` — Американо
- **Target:** `./assets/photos/drinks/coffee_americano.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Кофейная чашка · `150–180 мл` · Эспрессо с горячей водой.

```text
Ultra-appetizing luxury specialty coffee photography, 1:1 square centered composition. A refined matte-obsidian dark ceramic coffee cup resting on a matching dark saucer, filled with hot steaming black Americano coffee featuring a glossy dark espresso surface ringed by a delicate lace of warm hazelnut-gold crema. A soft wisp of translucent hot steam drifts upward. Crisp studio rim lighting carves out the sleek cup edge and saucer. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a subtle mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury beverage photography.
```

### 7.3. `coffee_cappuccino` — Капучино
- **Target:** `./assets/photos/drinks/coffee_cappuccino.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Чашка капучино · `180–200 мл` · Эспрессо с молоком и плотной молочной пеной.

```text
Ultra-appetizing luxury specialty coffee photography, 1:1 square centered composition. A classic wide matte-obsidian dark ceramic cappuccino cup resting on a matching dark saucer (shot at a slight 15-degree elevated angle to reveal the surface), filled with hot cappuccino topped with glossy, silky microfoam featuring crisp high-contrast rosetta latte art in rich roasted espresso brown and creamy ivory-white. A delicate curl of warm steam rises gently from the cup. Dramatic studio rim lighting highlights the creamy foam dome and dark ceramic sheen. Seated on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury coffee shot.
```

### 7.4. `coffee_latte` — Латте
- **Target:** `./assets/photos/drinks/coffee_latte.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Айриш-бокал / высокий бокал · `250–300 мл` · Нежный молочный слоистый кофе.

```text
Ultra-appetizing luxury specialty coffee photography, 1:1 square centered composition. A tall, elegant clear glass handled Irish latte mug showcasing a seductive, cleanly layered Latte: warm velvety steamed milk at the bottom, rich golden-brown espresso suspended dramatically in the middle, and a thick, pillowy ivory milk-foam crown gently dusted with tiny espresso flecks on top. Delicate wisps of rising hot steam curl above the rim. Warm studio backlighting illuminates the creamy gradient layers like liquid silk. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 editorial coffee photography.
```

### 7.5. `coffee_flat_white` — Флэт Уайт
- **Target:** `./assets/photos/drinks/coffee_flat_white.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Кофейная чашка · `160–180 мл` · Двойной эспрессо с тонкой глянцевой микропеной.

```text
Ultra-appetizing luxury specialty coffee photography, 1:1 square centered composition. A sleek medium matte-obsidian dark ceramic cup resting on a dark saucer (slight 15-degree elevated angle), filled with an intense Flat White made on double espresso, featuring a flat, mirror-glossy microfoam surface etched with an intricate creamy white tulip latte art over deep roasted crema. A gentle wisp of hot steam curls softly upward. Crisp studio rim lighting defines the sleek cup and silky foam texture. Seated on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 specialty coffee shot.
```

### 7.6. `coffee_raf` — Раф
- **Target:** `./assets/photos/drinks/coffee_raf.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Высокий бокал / большая чашка · `250–300 мл` · Сливочный десертный кофе с ванильным сахаром.

```text
Ultra-appetizing luxury specialty coffee photography, 1:1 square centered composition. A tall, sleek clear faceted crystal coffee glass filled with a decadent, ultra-creamy whipped Vanilla Raf coffee—an indulgent velvety latte-cream golden beige emulsion crowned with an airy silky whipped-cream microfoam dome dusted faintly with vanilla bean specks. Delicate hot steam curls gently from the top. Warm studio backlighting creates a luminous creamy caramel glow inside the glass. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury cafe photography.
```

---

## Раздел 8. Чай — 1-в-1 единый чайник 600 мл (7 позиций)

> **Инструкция 1-в-1:** Сгенерируйте `tea_assam` первым и зафиксируйте его как эталон. Для позиций `8.2`–`8.7` обязательно передавайте изображение `tea_assam` как **Image Reference (img2img)**, чтобы чайник, крышка, ручка, носик, ракурс, стол и освещение остались на 100% идентичными, а изменилась **только жидкость внутри**.

### 8.1. `tea_assam` — Чай Ассам *(МАСТЕР-ЭТАЛОН ЧАЙНИКА 600 МЛ)*
- **Target:** `./assets/photos/drinks/tea_assam.webp` *(перегенерация / мастер-эталон)*
- **Стандарт тренажёра:** Чайник `600 мл` · Чёрный индийский листовой чай (насыщенный тёмно-янтарный цвет).

```text
Ultra-appetizing luxury tea photography, 1:1 square centered composition. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height on a sleek dark obsidian-mahogany satin-gloss bar surface with a soft warm mirror reflection underneath, deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial rim glow (#6E0E28) behind the teapot, delicate translucent wisp of hot steam curling gently from the spout tip. LIQUID INSIDE ONLY: Filled 85% full with a rich, deeply saturated glowing mahogany-amber black Assam tea infusion, with a few dark rolled black tea leaves resting gently at the very bottom, lit from behind so the deep amber-copper tea blazes warmly like liquid garnet-gold. 85mm f/2.8 commercial beverage studio shot, zero extra props outside the teapot.
```

### 8.2. `tea_earl_grey` — Чай Эрл Грей *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tea_earl_grey.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Чёрный чай с бергамотом.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props), change ONLY the brewed liquid inside the glass teapot: filled 85% full with a luminous, crystal-clear copper-amber Earl Grey black tea glowing brightly with warm golden-orange highlights under studio backlighting, with dark black tea leaves settled cleanly at the bottom. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 8.3. `tea_wild_cherry` — Чай Дикая вишня *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tea_wild_cherry.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Чёрный чай с ароматом спелой лесной вишни.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props), change ONLY the brewed liquid inside the glass teapot: filled 85% full with a seductive, deeply luminous ruby-tinted dark amber-garnet Wild Cherry black tea infusion glowing richly like dark cherry-amber crystal under backlighting, with dark tea leaves settled at the bottom. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 8.4. `tea_sencha` — Чай Сенча *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tea_sencha.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Освежающий зелёный листовой чай.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props), change ONLY the brewed liquid inside the glass teapot: filled 85% full with a luminous, crystal-clear vibrant jade-gold green Sencha tea infusion glowing freshly like liquid peridot-gold under studio backlighting, with delicate unfurled green tea leaves settled gently at the bottom. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 8.5. `tea_milk_oolong` — Чай Молочный Улун *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tea_milk_oolong.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Нежный полуферментированный улун.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props), change ONLY the brewed liquid inside the glass teapot: filled 85% full with a silky, luminous pale champagne-gold creamy amber Milk Oolong infusion glowing softly with warm honey-ivory radiance under backlighting, with large unfurled oolong leaves resting gently at the bottom. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 8.6. `tea_mango_oolong` — Чай Манговый улун *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tea_mango_oolong.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Ароматизированный улун с манго.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props), change ONLY the brewed liquid inside the glass teapot: filled 85% full with a vibrant, luminous warm sunny golden-amber Mango Oolong infusion glowing richly like sunlit honey-amber under studio backlighting, with unfurled oolong tea leaves settled cleanly at the bottom. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 8.7. `tea_jasmine` — Чай Жасмин *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tea_jasmine.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Зелёный чай с цветками жасмина.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props), change ONLY the brewed liquid inside the glass teapot: filled 85% full with a delicate, crystal-clear luminous pale golden-chartreuse Jasmine green tea glowing softly under studio backlighting, with a few pale white jasmine blossoms and green tea leaves floating gently inside the clear infusion. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

---

## Раздел 9. Чай без чая — 1-в-1 единый чайник 600 мл (6 позиций)

> **Инструкция 1-в-1:** Все 6 авторских ягодно-пряных настоев («Чай без чая») генерируются от того же мастер-эталона `tea_assam.webp`. Чайник, крышка, ракурс, стол и фон остаются **1-в-1**, меняется только цвет настоя и натуральные ягоды/фрукты/специи, плавающие **внутри** прозрачной стеклянной колбы.

### 9.1. `tnt_currant_mint` — Смородина & мята *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tnt_currant_mint.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Ягодный горячий настой без чайного листа (чёрная смородина и свежая мята).

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props outside the teapot), change ONLY the contents inside the glass teapot: filled 85% full with a vibrant, deeply glowing jewel-like purple-ruby blackcurrant hot infusion (no tea leaves), with plump whole dark blackcurrant berries and bright vibrant green fresh mint leaves suspended naturally inside the glowing berry liquid. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 9.2. `tnt_raspberry_passion` — Малина & маракуйя *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tnt_raspberry_passion.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Сладкая малина и тропическая маракуйя без чайного листа.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props outside the teapot), change ONLY the contents inside the glass teapot: filled 85% full with a luscious, brightly glowing coral-crimson raspberry and passionfruit hot fruit infusion (no tea leaves), with whole plump red raspberries and golden passionfruit pulp with dark seeds swirling visibly inside the luminous liquid. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 9.3. `tnt_mulled` — Глинтвейн б/а *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tnt_mulled.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Безалкогольный пряный глинтвейн (корица, гвоздика, цитрус).

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props outside the teapot), change ONLY the contents inside the glass teapot: filled 85% full with a rich, deeply saturated glowing ruby-garnet non-alcoholic mulled spice infusion (no tea leaves), with a cinnamon stick, whole star anise, clove buds, and juicy fresh orange slices floating visibly inside the glowing dark crimson liquid. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 9.4. `tnt_sea_buckthorn` — Пряная облепиха с апельсином *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tnt_sea_buckthorn.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Солнечная облепиха, апельсин и согревающие специи.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props outside the teapot), change ONLY the contents inside the glass teapot: filled 85% full with a vibrant, intensely glowing fiery golden-orange spiced sea buckthorn hot infusion (no tea leaves), filled visibly inside with bright orange sea buckthorn berries, a fresh orange slice, and a cinnamon stick glowing like liquid sun under backlighting. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 9.5. `tnt_cranberry_orange` — Клюква & апельсин *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tnt_cranberry_orange.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Терпкая клюква и сладкий апельсин.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props outside the teapot), change ONLY the contents inside the glass teapot: filled 85% full with a crisp, brilliantly glowing scarlet-ruby cranberry and orange hot fruit infusion (no tea leaves), with vibrant red whole cranberries and bright fresh orange slices suspended cleanly inside the luminous crimson liquid. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

### 9.6. `tnt_ginger_lemon` — Имбирь & лимон *(1-в-1 от эталона `tea_assam`)*
- **Source Reference:** `./assets/photos/drinks/tea_assam.webp` *(мастер-эталон)*
- **Target:** `./assets/photos/drinks/tnt_ginger_lemon.webp`
- **Стандарт тренажёра:** Чайник `600 мл` · Бодрящий свежий имбирь и лимон.

```text
Using the exact same teapot geometry, lid, handle, spout, camera angle, framing, dark bar tabletop, mirror reflection, lighting, steam wisp, and dark obsidian-burgundy background from the reference image tea_assam.webp (100% identical vessel and composition, zero extra props outside the teapot), change ONLY the contents inside the glass teapot: filled 85% full with a radiant, luminous crystal-golden ginger and lemon hot infusion (no tea leaves), with thin translucent slices of fresh golden ginger root and bright yellow lemon wheels floating cleanly inside the sunlit amber-gold liquid. CANONICAL TEAPOT LOCK: Modern minimalist 600 ml round clear borosilicate glass teapot with smooth spherical belly, slender curved clear glass spout pointing right, ergonomic clear glass C-handle on the left, fitted flat matte-black and brushed champagne-gold metallic lid with a subtle round gold finial knob, crystal-clear glass interior with no opaque metal basket hiding the liquid. Dead-center straight-on 10-degree front-side profile view (handle left, spout right), occupying ~65% of frame width and ~60% of frame height, 1:1 square, 85mm f/2.8 studio photography.
```

---

## Раздел 10. Дополнительно к напиткам (7 позиций)

### 10.1. `addon_lemon` — Лимон (нарезка)
- **Target:** `./assets/photos/drinks/addon_lemon.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Розетка / блюдце · Порция долек свежего лимона.

```text
Ultra-appetizing luxury restaurant garnish photography, 1:1 square centered composition. A sleek small matte-black obsidian ceramic saucer holding freshly sliced, juicy bright-yellow lemon half-moon wedges fanned neatly with glistening translucent citrus pulp catching crisp studio highlights. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a subtle reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 high-contrast macro studio shot.
```

### 10.2. `addon_honey` — Мёд
- **Target:** `./assets/photos/drinks/addon_honey.webp` *(перегенерация в едином стиле)*
- **Стандарт тренажёра:** Розетка / соусник · Натуральный мёд в розетке к чаю.

```text
Ultra-appetizing luxury culinary photography, 1:1 square centered composition. A sleek small crystal glass rosette ramekin filled with luminous, thick translucent golden-amber natural honey glowing richly like liquid sun under focused studio backlighting, accompanied by a miniature sleek wooden honey dipper resting across the rim with one glossy golden honey drop catching the light. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a warm golden reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 luxury editorial food photography.
```

### 10.3. `addon_cream` — Сливки
- **Target:** `./assets/photos/drinks/addon_cream.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Соусник / сливочник · Порция сливок к кофе или чаю.

```text
Ultra-appetizing luxury cafe photography, 1:1 square centered composition. A sleek miniature crystal glass or matte-obsidian ceramic creamer pitcher with a delicate pouring spout, filled with rich, silky snow-white fresh dairy cream glistening cleanly at the meniscus under crisp studio rim lighting. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a soft mirror reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 minimalist studio photography.
```

### 10.4. `addon_mint` — Мята
- **Target:** `./assets/photos/drinks/addon_mint.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Розетка / блюдце · Свежая мята к чаю или напиткам.

```text
Ultra-appetizing luxury culinary photography, 1:1 square centered composition. A sleek small matte-black obsidian ceramic saucer holding a lush, vibrant bouquet of fresh emerald-green mint sprigs dotted with glistening micro-droplets of crisp water, illuminated by clean studio rim lighting highlighting the velvety serrated leaf texture. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a subtle reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial glow (#5E0B22). 85mm f/2.8 macro studio shot.
```

### 10.5. `addon_thyme` — Чабрец
- **Target:** `./assets/photos/drinks/addon_thyme.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Розетка / блюдце · Ароматный чабрец к чайнику.

```text
Ultra-appetizing luxury culinary photography, 1:1 square centered composition. A sleek small matte-black obsidian ceramic saucer holding a neat bundle of aromatic fresh green thyme sprigs with tiny delicate leaves catching warm crisp studio rim lighting. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a soft reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a subtle warm crimson-burgundy radial glow (#5E0B22). 85mm f/2.8 macro culinary photography.
```

### 10.6. `addon_milk` — Молоко
- **Target:** `./assets/photos/drinks/addon_milk.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Молочник · Молочник к чаю или кофе.

```text
Ultra-appetizing luxury cafe photography, 1:1 square centered composition. A sleek miniature clear borosilicate glass milk pitcher with a clean pouring spout and handle, filled with fresh, pure snowy-white milk illuminated by crisp studio rim lighting that emphasizes the clean glass curve and velvety white liquid. Seated on a dark obsidian-mahogany satin-gloss bar tabletop with a soft reflection. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 minimalist studio photography.
```

### 10.7. `addon_syrup` — Сироп
- **Target:** `./assets/photos/drinks/addon_syrup.webp` *(необходимо сгенерировать)*
- **Стандарт тренажёра:** Шот / соусник · Сироп в кофе или напиток по вкусу.

```text
Ultra-appetizing luxury bar photography, 1:1 square centered composition. A sleek miniature crystal glass 50 ml pourer shot filled with lustrous, jewel-like glowing golden-caramel syrup radiating warm amber-mahogany brilliance under focused studio backlighting. Razor-sharp rim highlights on the crystal glass, warm amber mirror reflection on a dark obsidian-mahogany satin-gloss bar tabletop. Seamless deep nocturnal obsidian-burgundy background (#090406) with a warm crimson-burgundy radial glow (#6E0E28). 85mm f/2.8 commercial beverage photography.
```
