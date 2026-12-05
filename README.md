# EuroMix Bazar — інтернет-магазин

Сайт магазину **EuroMix Bazar** (продукти зі Східної Європи та Балкан, Hvidovre, Данія).
Каталог, товари, контакти й графік роботи зібрані з
[euromixbazar.choiceqr.com](https://euromixbazar.choiceqr.com/delivery/section:frozen).

## Структура

```
EuroMix/
├── backend/                 # NestJS API (порт 3000)
│   └── src/
│       ├── data/            # store-data.json (зібрані дані), translations.json (переклади), DataService, GET /store
│       ├── categories/      # GET /categories, /categories/:slug
│       └── products/        # GET /products (фільтри, пошук, сортування), /products/:id
├── frontend/                # React + TypeScript (порт 3001)
│   └── src/
│       ├── api.ts           # типи та запити до API
│       ├── hooks.ts         # завантаження даних, кошик (zustand, зберігається в localStorage)
│       ├── components/      # шапка, мегаменю каталогу, картка товару, кошик, футер…
│       └── pages/           # головна, каталог/пошук, товар, контакти, 404
└── scripts/scraper.js       # оновлення даних з сайту магазину
```

## Запуск

```bash
npm run install:all     # один раз — встановити залежності

npm run backend:dev     # http://localhost:3000
npm run frontend:dev    # http://localhost:3001  (в окремому терміналі)
```

## Оновлення товарів

```bash
npm run scraper
```

Скрапер проходить усі розділи сайту та перезаписує `backend/src/data/store-data.json`.

## Мови

Сайт доступний українською, англійською, польською та російською. При першому відвідуванні показується вікно вибору мови з прапорами; змінити мову можна в шапці сайту (вибір зберігається в браузері). Посилання на кшталт `/?lang=en` одразу встановлює мову.

- Тексти інтерфейсу — `frontend/src/i18n.ts`.
- Назви розділів, категорій і товарів — `backend/src/data/translations.json`, ключі — `slug` (стабільні після повторного скрапінгу). Нові товари без перекладу показуються з оригінальною назвою.
- Усі ендпоінти каталогу приймають `?lang=uk|en|ru|pl` (за замовчуванням `uk`). Пошук працює одразу по всіх мовах.
Бекенд у режимі `start:dev` підхопить зміни автоматично.

## API

| Запит | Опис |
|---|---|
| `GET /store` | інформація про магазин, контакти, графік |
| `GET /categories?lang=` | розділи з підкатегоріями та кількістю товарів |
| `GET /categories/:slug?lang=` | один розділ |
| `GET /products?lang=&section=&category=&search=&minPrice=&maxPrice=&sort=&skip=&take=` | список товарів (без `section` — усі товари); `sort`: `price_asc`, `price_desc`, `name` |
| `GET /products/:id?lang=` | товар + схожі товари |

## Деплой на Vercel

Увесь проєкт розгортається як **один** проєкт Vercel (налаштування — у `vercel.json`):

- фронтенд збирається в статичний сайт (`frontend/build`);
- бекенд NestJS працює як serverless-функція `api/index.js` → `backend/src/serverless.ts`, доступна на тому ж домені за адресою `/api/...` (наприклад, `/api/products?lang=en`);
- у production-збірці фронтенд звертається до `/api`, тож змінні середовища не потрібні.

У налаштуваннях проєкту Vercel: **Root Directory** — порожньо (корінь репозиторію), **Framework Preset** — `Other`. Кожен `git push` у `main` автоматично оновлює сайт.
