# MoodSpace Catalog

Каталог картин на Next.js 14 + Tailwind CSS.

## Быстрый старт

### 1. Установи зависимости
```bash
npm install
```

### 2. Запусти локально
```bash
npm run dev
```
Открой http://localhost:3000

### 3. Добавь свои картины

Открой файл `data/paintings.ts` и добавляй картины по шаблону.

Фото клади в папку `public/images/paintings/`.
Именуй файлы: `abstract-001.webp`, `minimal-001.webp` и т.д.

### 4. Деплой на Vercel

```bash
# Установи Vercel CLI
npm i -g vercel

# Задеплой
vercel
```

Или через GitHub:
1. Запушь проект на GitHub
2. Зайди на vercel.com → New Project → выбери репо
3. Deploy — готово!

## Структура проекта

```
moodspace-catalog/
├── app/
│   ├── catalog/        # Страница каталога
│   ├── globals.css     # Глобальные стили
│   └── layout.tsx      # Корневой layout
├── components/
│   └── catalog/
│       ├── PaintingCard.tsx   # Карточка картины
│       └── FilterPanel.tsx    # Панель фильтров
├── data/
│   └── paintings.ts    # ВСЕ ДАННЫЕ КАРТИН ЗДЕСЬ
├── lib/
│   └── useFilters.ts   # Логика фильтрации
└── public/
    └── images/
        └── paintings/  # Фото картин (WebP)
```

## Добавление картины

В файле `data/paintings.ts`:

```typescript
{
  id: '007',                          // уникальный номер
  slug: 'moya-kartina',               // URL: /catalog/moya-kartina
  title: 'Моя картина',
  description: 'Описание работы',
  image: '/images/paintings/abstract-007.webp',
  category: ['abstract'],             // категории
  room: ['living', 'bedroom'],        // подходящие комнаты
  style: ['modern', 'scandi'],        // стили интерьера
  color: ['beige', 'gold'],           // цвета
  contrast: 'calm',                   // calm | medium | accent
  orientation: 'vertical',           // vertical | horizontal | square
  prices: {
    S:  15000,   // 80×120 см
    M:  24000,   // 100×150 см
    L:  38000,   // 120×180 см
  },
  available: true,
}
```

## Конвертация фото в WebP

```bash
# Установи cwebp (macOS)
brew install webp

# Конвертируй одно фото
cwebp input.jpg -q 85 -o output.webp

# Конвертируй все jpg в папке
for f in *.jpg; do cwebp "$f" -q 85 -o "${f%.jpg}.webp"; done
```

## Подключение к AmoCRM

В файле `data/paintings.ts` замени webhook URL:
```typescript
const CRM_WEBHOOK = 'https://твой-домен.amocrm.ru/api/leads/...'
```
