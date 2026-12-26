# VoltGrid

Лендінг та сторінка контактів сервісу зарядної інфраструктури VoltGrid (AC/DC EV-станції для бізнесу та ЖК) на React 19, Vite, Tailwind CSS v4 та `shadcn/ui`.

## Вимоги

- Node.js (рекомендовано LTS)
- npm (або Bun — у репозиторії наявні `package-lock.json` та `bun.lock`)

## Швидкий старт

```sh
npm install
npm run dev
```

## Команди

| Команда | Призначення |
| --- | --- |
| `npm run dev` | Запуск Vite dev-сервера |
| `npm run build` | Перевірка TypeScript (`tsc -b`) та production-збірка у `dist/` |
| `npm run lint` | Перевірка коду через ESLint |
| `npm run preview` | Локальний перегляд production-збірки |

## Структура проєкту

```text
public/
  llms.txt, robots.txt, sitemap.xml
  assets/                # Фото, брендинг та фавікон
src/
  components/
    sections/            # Hero, About, Solutions, Benefits, Process, Scenarios, Faq
    ui/                  # shadcn/ui примітиви
    ChargingConfigurator.tsx
  data/                  # types.ts, home.ts, solutions.ts, voltgrid.ts (реекспорт)
  lib/                   # Утиліти
  pages/                 # HomePage, ContactPage
  index.css              # Токени (`#059669` смарагд, `#f4f6f5`/`#0b1215`, шрифт Manrope)
```

## Перед продакшеном

- Форма на сторінці контактів працює в **демо-режимі** (імітація відправки `450 мс` без реального запиту на сервер).
- Замініть домен `voltgrid.ua` у `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `index.html` і тестові контакти на актуальні.
- Файл `IMAGE-PROMPTS.md` містить промпти для генерації візуальних матеріалів.
