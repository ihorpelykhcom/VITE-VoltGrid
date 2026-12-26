# VoltGrid — Промпти для генерації нових фото та ілюстрацій

Усі поточні зображення перевірено за реальними розмірами WebP і пропорціями контейнерів на сайті. Головна причина кропу, «зуму» та візуального розмиття — квадратні файли `2048×2048` (`1:1`), які розтягнуті у широкі контейнери (`16:9`, `2.1:1`, `2.6:1`), а також неоднакові пропорції ілюстрацій послуг (`1.49`–`1.82`).

---

## 1. Фірмова палітра (HEX)

Використовуйте ці кольори в усіх промптах, щоб фото й ілюстрації виглядали як єдина зйомка бренду **VoltGrid**:

| Роль | Колір | HEX |
|---|---|---|
| Основний акцент (корпус LED-підсвітки, кнопки, розмітка) | Emerald Primary | `#059669` |
| Темний акцент (ілюстрації, тіні графіки, логотипи) | Emerald Deep | `#047857` |
| Глибокий зелений (контури, темні акценти) | Emerald Dark | `#065F46` |
| Світлий LED-світильник (тонкі смужки стану на станціях) | Emerald Glow | `#34D399` |
| Дуже світлий фон іконок / м’які акценти | Emerald Soft | `#ECFDF5` |
| Основний темний (стійки станцій, одяг, темний графіт) | Deep Slate Ink | `#0B1215` |
| Основний світлий фон сторінки | Clean Canvas | `#F4F6F5` |
| Фон під line-art ілюстраціями `services/*.webp` | Illustration Surface | `#EFF2F1` |
| Чистий білий (панелі станцій, фасади) | Pure White | `#FFFFFF` |

### Універсальний Negative Prompt (додавати до всіх генерацій)

```text
blurry, low resolution, stretched aspect ratio, distorted cars, deformed hands, extra fingers, garbled text, misspelled VoltGrid logo, watermarks, neon purple, blue glow, red lighting, orange tint, oversaturated, harsh HDR, cartoon style, 3D plastic render, black cutout background, messy cables, cluttered parking lot
```

### Рекомендації по експорту
- **Формат:** WebP (quality `80–85`, цільовий розмір **120–260 КБ** для фото, **40–90 КБ** для line-art).
- **Точні пікселі:** генеруйте **одразу у потрібному `aspect ratio`**, без обрізки з квадрату `1:1`.
- **Чистота кадру:** у Hero залишайте **ліву третину темнішою/вільнішою** під білий заголовок H1 та кнопки.

---

## 2. Зведена таблиця всіх зображень (14 файлів)

| № | Файл у `public/assets/` | Секція на сайті | Було (проблема) | Потрібно (`ratio` / `px`) |
|---|---|---|---|---|
| 01 | `home/hero-charging-bg.webp` *(нове)* | Hero (`#hero`, весь екран) | Було квадрат `1:1` (дубль проєкту) або вирізаний дім `4.19 MB` | **`16:9`** · `2560×1440` |
| 02 | `about/solar-performance-monitoring.webp` | Слайдер огляду (`#about`) | Було `2048×2048` (`1:1`) у широкому `2.4:1` — різало кадр | **`16:9`** · `1920×1080` |
| 03 | `projects/residential-rooftop-solar.webp` | Проєкт 1 + Слайдер | Було `2048×2048` (`1:1`) у картці `16:11` | **`3:2`** · `1800×1200` |
| 04 | `projects/commercial-solar-installation.webp` | Проєкт 2 + Сценарій 1 | `2496×1660` (`1.50`) — оновити під єдину кольорокорекцію | **`3:2`** · `1800×1200` |
| 05 | `projects/home-solar-panel-setup.webp` | Проєкт 3 + Сценарій 2 | `2435×1664` (`1.46`) — оновити під єдиний стиль | **`3:2`** · `1800×1200` |
| 06 | `projects/solar-system-inspection.webp` | Проєкт 4 + Сценарій 5 | `2496×1662` (`1.50`) — оновити під єдиний стиль | **`3:2`** · `1800×1200` |
| 07 | `home/benefits-rooftop-tablet.webp` | Переваги (праве велике фото) | Було `2048×2048` (`1:1`), краще легкий портрет/квадрат | **`4:5`** або **`1:1`** · `1400×1600` |
| 08 | `home/process-solar-installers.webp` | Процес (ліве фото) + Сценарій 4 | Було `2048×2048` (`1:1`) у широкому `2:1` — сильний кроп | **`16:10`** · `1600×1000` |
| 09 | `services/commercial-solar.webp` | Рішення 1 (DC 60–160 кВт) | `2599×1568` (`1.66`), нерівні поля | **`16:10`** · `1600×1000` |
| 10 | `services/home-solar-installation.webp` | Рішення 2 (AC 7–22 кВт ЖК) | `2734×1504` (`1.82`), не збігається з іншими | **`16:10`** · `1600×1000` |
| 11 | `services/smart-monitoring.webp` | Рішення 3 (Облік і сервіси) | `2602×1568` (`1.66`) | **`16:10`** · `1600×1000` |
| 12 | `services/battery-storage.webp` | Рішення 4 (DLM-балансування) | `2599×1568` (`1.66`) | **`16:10`** · `1600×1000` |
| 13 | `services/solar-financing.webp` | Рішення 5 (Комерційні хаби) | `2602×1568` (`1.66`) | **`16:10`** · `1600×1000` |
| 14 | `services/ev-charger-installation.webp` | Рішення 6 (Монтаж і сервіс) | `2480×1664` (`1.49`), завелике по висоті | **`16:10`** · `1600×1000` |

> Після заміни файлів старі невикористовувані `home/hero-solar-home.webp` (4.19 MB), `layout/footer-solar-field.webp` (4.64 MB), `people/*.webp` та `layout/social-*.webp` можна видалити. Для файлу №01 оновіть `src` у `src/pages/HomePage.tsx` з `residential-rooftop-solar.webp` на `/assets/home/hero-charging-bg.webp`.

---

## 3. Промпти для фотографій (№01–№08)

### №01 · `public/assets/home/hero-charging-bg.webp` — Hero-фон (`16:9` · `2560×1440`)
**Суть:** Сучасний європейський котедж / бізнес-резиденція у вечірніх сутінках (blue hour), дві зарядні станції з тонкими смарагдовими смужками та електромобіль праворуч; ліва частина кадру темніша й спокійна під білий заголовок H1.

```text
Architectural editorial wide-angle photograph of a minimalist modern concrete and dark-timber European residence with a private EV charging bay at blue hour twilight. On the right third of the frame, two sleek white (#FFFFFF) and deep slate graphite (#0B1215) EV charging pedestals with subtle vertical emerald green LED status strips (#059669 and #34D399) and painted emerald charging bay markings (#047857) on matte gray pavers. A dark metallic modern electric sedan is plugged in and charging. Warm interior architectural lighting glows softly through floor-to-ceiling windows, balanced against cool twilight slate shadows on the left third of the composition (negative space for white headline text). Rooftop dark matte solar panels (#0B1215). Shot on Hasselblad X2D 100C, 28mm tilt-shift lens, f/5.6, razor-sharp architectural lines, ultra-clean realism, natural color grading, no logos or readable text. Aspect ratio 16:9, 2560x1440.
```

---

### №02 · `public/assets/about/solar-performance-monitoring.webp` — Слайдер огляду (`16:9` · `1920×1080`)
**Суть:** Широкий горизонтальний кадр: інженерка на паркінгу бізнес-центру перевіряє графіки навантаження EV-станцій на планшеті. Голова і планшет у центрі-ліворуч, праворуч — ряд зарядних стійок і авто.

```text
Wide horizontal commercial photograph of a confident female electrical engineer in her early 30s standing on a clean sunlit European business-center parking lot, inspecting EV charging load telemetry on a rugged dark tablet (#0B1215). She wears a white safety hard hat (#FFFFFF) and a dark slate navy-graphite utility jacket (#0B1215) with subtle emerald green (#059669) reflective seam accents. Behind her stretching across the right two-thirds of the frame is a neat row of sleek white (#FFFFFF) and dark slate (#0B1215) dual-port DC fast charging stations with thin emerald LED strips (#059669), painted emerald EV bay stripes (#047857), and two dark-gray electric SUVs parked cleanly. Crisp daylight sky, modern glass-and-concrete office facade in the background, subtle depth of field, clean natural colors, no text overlays or watermarks. Shot on Sony A7R V, 35mm f/4, tack-sharp focus, editorial corporate photography. Aspect ratio 16:9, 1920x1080.
```

---

### №03 · `public/assets/projects/residential-rooftop-solar.webp` — Проєкт 1: Приватний будинок (`3:2` · `1800×1200`)
**Суть:** Денне архітектурне фото сучасного приватного будинку з даховими сонячними панелями, настінним накопичувачем та зарядною станцією біля гаража.

```text
Bright golden-hour architectural photograph of a contemporary minimalist European private house with white plaster walls (#FFFFFF), dark slate standing-seam pitched roof (#0B1215) fitted with flush matte black solar panels, and warm cedar accents. On the driveway in the lower-right foreground, a sleek wall-mounted battery storage unit (#FFFFFF with #0B1215 side trim) and two compact EV charging pedestals with subtle emerald green accents (#059669) and clean emerald parking icon marking (#047857) on light gray paving stones. A charcoal electric hatchback is connected to the charger. Lush trimmed greenery, clear soft sky, full building framed comfortably with breathing room on all sides. Shot on Canon EOS R5, 24mm tilt-shift lens, f/8, crisp natural realism, zero brand text or distortion. Aspect ratio 3:2, 1800x1200.
```

---

### №04 · `public/assets/projects/commercial-solar-installation.webp` — Проєкт 2: Зарядний хаб для бізнесу (`3:2` · `1800×1200`)
**Суть:** Двоє інженерів у жилетах узгоджують схему запуску швидкісного DC-хабу біля бізнес-центру.

```text
Authentic documentary-style corporate photograph of two EV infrastructure engineers reviewing installation plans together next to a row of commercial DC fast charging stations at a modern European office park. One holds a slim dark aluminum laptop (#0B1215), the other holds a clean technical schematic sheet. Both wear white hard hats (#FFFFFF) and dark slate-gray technical shirts with clean safety vests featuring muted emerald green (#059669) accents. Behind them stand three white (#FFFFFF) and deep slate (#0B1215) dual-cable DC fast chargers with subtle emerald status LEDs (#34D399) and painted emerald charging bay markings (#047857). Modern glass business center architecture, parked electric sedans, crisp overcast daylight with soft shadows. Shot on Leica SL3, 50mm f/4, sharp natural skin textures, no garbled text. Aspect ratio 3:2, 1800x1200.
```

---

### №05 · `public/assets/projects/home-solar-panel-setup.webp` — Проєкт 3: Паркінг житлового комплексу (`3:2` · `1800×1200`)
**Суть:** Чистий паркінг сучасного ЖК із рядом AC-зарядних станцій, які налаштовують двоє монтажників.

```text
Crisp architectural lifestyle photograph of a residential apartment complex outdoor parking court with a newly installed row of sleek AC EV charging pedestals. Four minimalist white (#FFFFFF) and deep slate (#0B1215) charging units with slim emerald green LED light bars (#059669) and a matching white power distribution cabinet sit neatly on a concrete curb above clean asphalt bays marked with subtle emerald stripes (#047857). Two technicians in white t-shirts, dark work pants, and white hard hats (#FFFFFF) inspect and calibrate one open terminal carefully. Contemporary light plaster European residential building (#F4F6F5), manicured young trees, soft bright daylight with crisp natural contrast, balanced wide framing. Shot on Nikon Z8, 35mm f/5.6, razor-sharp detail, no messy tools or text logos. Aspect ratio 3:2, 1800x1200.
```

---

### №06 · `public/assets/projects/solar-system-inspection.webp` — Проєкт 4: Зарядна точка з накопиченням енергії (`3:2` · `1800×1200`)
**Суть:** Сучасна комерційна локація з сонячним навісом, контейнерним накопичувачем енергії та інженером, який перевіряє систему.

```text
Editorial industrial photograph of a clean commercial EV charging hub featuring cantilevered dark-slate solar canopy carports (#0B1215), four tall white-and-graphite DC charging pedestals (#FFFFFF and #0B1215) with thin emerald LED strips (#059669), and a modular white battery energy storage container (#F4F6F5 with subtle #047857 accent stripe) in the background. On the right third, a male commissioning engineer in crisp slate work coveralls (#0B1215) and a white safety helmet (#FFFFFF) inspects a dark clipboard while checking the chargers. Clean asphalt bays with crisp white lines and muted emerald EV markings (#047857), modern electric SUVs charging, clear soft daylight sky. Shot on Hasselblad X2D 100C, 38mm f/5.6, authentic European architecture, ultra sharp, no brand logos or unreadable text. Aspect ratio 3:2, 1800x1200.
```

---

### №07 · `public/assets/home/benefits-rooftop-tablet.webp` — Переваги, праве фото (`4:5` · `1400×1750`)
**Суть:** Вертикально-збалансований кадр із менеджеркою/інженеркою об’єкта з планшетом під чистим сталевим навісом EV-хабу.

```text
Clean vertical editorial portrait photograph of a smiling professional woman in her late 30s holding a matte space-gray tablet (#0B1215) while reviewing charging hub analytics under a sleek minimalist brushed-aluminum and dark slate EV charging canopy (#0B1215). She wears a tailored charcoal-navy smart casual shirt (#0B1215). Behind her are neatly parked electric sedans (white and dark silver) connected to slim white (#FFFFFF) and slate (#0B1215) EV charging pedestals with subtle emerald green LED strips (#059669) and clean emerald bay paint (#047857). Bright clear daylight, clean modern concrete pavement, shallow natural depth of field, warm realistic skin tone, head framed comfortably with ample headroom. Shot on Sony A7R V, 50mm f/3.2, editorial corporate photography, no brand logos or watermarks. Aspect ratio 4:5, 1400x1750.
```

---

### №08 · `public/assets/home/process-solar-installers.webp` — Процес, ліве фото (`16:10` · `1600×1000`)
**Суть:** Горизонтальний кадр: двоє монтажників у чистому критому паркінгу ЖК підключають стійку EV-зарядки поруч із розподільною шафою.

```text
Horizontal documentary commercial photograph inside a clean semi-open concrete ground-floor parking deck of a modern European residential building. Two skilled electrical technicians in dark slate utility shirts (#0B1215), clean safety vests with muted emerald trim (#059669), and white safety helmets (#FFFFFF) are calmly calibrating a newly mounted white (#FFFFFF) and deep slate (#0B1215) EV charging pedestal connected via neat steel conduit to a wall-mounted white power distribution cabinet. Subtle emerald LED indicators (#34D399) glow cleanly on the chargers, tidy asphalt bays with muted emerald paint (#047857) in the left foreground, modern apartment facade visible in daylight behind. Shot on Canon EOS R5, 35mm f/5, authentic crisp lighting, tidy professional job site, no messy debris or garbled text. Aspect ratio 16:10, 1600x1000.
```

---

## 4. Промпти для line-art ілюстрацій послуг (`services/*.webp`, №09–№14)

Усі 6 ілюстрацій мають бути **абсолютно однаковими за стилем, товщиною лінії та пропорціями (`16:10`, `1600×1000`)**, на рівному фоні **`#EFF2F1`**, намальовані єдиним кольором **`#047857`** (із тонкими допоміжними штрихами `#059669`), щоб ідеально лягали через `mix-blend-multiply` у картках розділу «Рішення».

### №09 · `public/assets/services/commercial-solar.webp` — Швидкісні DC-станції (`16:10` · `1600×1000`)
```text
Minimalist flat monoline architectural vector illustration on a uniform flat light gray-sage background (#EFF2F1). Clean uniform-weight strokes strictly in deep emerald green (#047857) with subtle secondary line detail in emerald (#059669). No shading, no gradients, no fills except background color. Depicts three sleek dual-port DC fast EV charging pedestals standing evenly spaced in front of a crisp minimalist modern commercial glass-and-concrete building facade. Balanced generous margins around the artwork, centered horizontally and vertically, Swiss technical catalog aesthetic, crisp vector edges, zero text or letters. Aspect ratio 16:10, 1600x1000.
```

### №10 · `public/assets/services/home-solar-installation.webp` — AC-станції для паркінгів ЖК (`16:10` · `1600×1000`)
```text
Minimalist flat monoline architectural vector illustration on a uniform flat light gray-sage background (#EFF2F1). Clean uniform-weight strokes strictly in deep emerald green (#047857) with subtle secondary line detail in emerald (#059669). No shading, no gradients, no fills. Depicts a sleek minimalist multi-story European apartment building next to a neat covered parking canopy with two compact AC EV charging pedestals, a small power cabinet, and a modern electric sedan plugged in. Balanced generous margins, centered composition, Swiss technical diagram aesthetic, crisp sharp lines, zero text or letters. Aspect ratio 16:10, 1600x1000.
```

### №11 · `public/assets/services/smart-monitoring.webp` — Облік заряджання та цифрові сервіси (`16:10` · `1600×1000`)
```text
Minimalist flat monoline technical vector illustration on a uniform flat light gray-sage background (#EFF2F1). Clean uniform-weight strokes strictly in deep emerald green (#047857) with subtle secondary line detail in emerald (#059669). No shading, no gradients, no fills. Depicts a clean EV charging station paired with a minimalist floating dashboard panel showing a smooth bar chart, an upward line graph, and simple session status icons (no readable numbers or text). Balanced generous margins, centered composition, Swiss UI engineering diagram aesthetic, crisp vector lines. Aspect ratio 16:10, 1600x1000.
```

### №12 · `public/assets/services/battery-storage.webp` — Динамічне балансування потужності (`16:10` · `1600×1000`)
```text
Minimalist flat monoline technical vector illustration on a uniform flat light gray-sage background (#EFF2F1). Clean uniform-weight strokes strictly in deep emerald green (#047857) with subtle secondary line detail in emerald (#059669). No shading, no gradients, no fills. Depicts a wall-mounted smart load-balancing energy controller connected by crisp geometric power lines to three evenly spaced EV charging pedestals, visually showing balanced distribution. Balanced generous margins, centered composition, Swiss engineering schematic aesthetic, crisp clean lines, zero text or letters. Aspect ratio 16:10, 1600x1000.
```

### №13 · `public/assets/services/solar-financing.webp` — Комерційні зарядні хаби (`16:10` · `1600×1000`)
```text
Minimalist flat monoline architectural vector illustration on a uniform flat light gray-sage background (#EFF2F1). Clean uniform-weight strokes strictly in deep emerald green (#047857) with subtle secondary line detail in emerald (#059669). No shading, no gradients, no fills. Depicts a minimalist commercial business hub with a cantilevered solar carport canopy, three sleek charging bays, a compact transformer cabinet, and a clean rising efficiency line motif integrated into the ground plane. Balanced generous margins, centered composition, Swiss technical catalog aesthetic, crisp vector lines, zero text or letters. Aspect ratio 16:10, 1600x1000.
```

### №14 · `public/assets/services/ev-charger-installation.webp` — Планування, монтаж і сервіс (`16:10` · `1600×1000`)
```text
Minimalist flat monoline editorial vector illustration on a uniform flat light gray-sage background (#EFF2F1). Clean uniform-weight strokes strictly in deep emerald green (#047857) with subtle secondary line detail in emerald (#059669). No shading, no gradients, no fills. Depicts an EV engineer holding a sleek tablet beside a newly installed charging pedestal and an electric car, with a minimalist building outline and clean geometric tree behind them. Balanced generous margins, centered composition, Swiss technical diagram aesthetic, crisp vector lines, zero text or letters. Aspect ratio 16:10, 1600x1000.
```
