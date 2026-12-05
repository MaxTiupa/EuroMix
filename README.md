# EuroMix - E-commerce Platform

Сайт для магазину EuroMix з повноцінним функціоналом.

## Структура проекту

```
euromix/
├── backend/          # Nest.js API
├── frontend/         # React додаток
├── scripts/          # Утиліти для скрейпінгу та інших завдань
└── package.json      # Root package.json для монорепо
```

## Технології

- **Backend**: Node.js, Nest.js, PostgreSQL
- **Frontend**: React, TypeScript
- **Scraper**: Node.js + Cheerio для збору товарів

## Розробка

### Backend
```bash
npm run backend:dev
```

### Frontend
```bash
npm run frontend:dev
```

### Скрейпінг товарів
```bash
npm run scraper
```

## Встановлення залежностей

```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```
