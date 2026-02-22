// ============================================================
//  БАЗА ДАННЫХ КАРТИН MOODSPACE
//  Все форматы и цены — реальные данные клиента
// ============================================================

export type PaintingFormat =
  | 'S'      // 80×120  — 8 990 ₽
  | 'M'      // 100×150 — 12 390 ₽
  | 'SQ100'  // 100×100 — 8 990 ₽
  | 'SQ120'  // 120×120 — 11 990 ₽
  | 'L'      // 120×180 — 15 690 ₽
  | 'H'      // 180×90  — 13 290 ₽ (горизонталь)
  | 'XL100'  // 100×200 — 16 590 ₽
  | 'XL120'  // 120×240 — 21 990 ₽

export type PaintingOrientation = 'vertical' | 'horizontal' | 'square'

export type PaintingCategory =
  | 'bestsellers'
  | 'abstract'
  | 'minimal'
  | 'nature'
  | 'urban'
  | 'classic'
  | 'bw'
  | 'texture'
  | 'japandi'
  | 'artdeco'
  | 'business'
  | 'erotic'
  | 'custom'

export type PaintingRoom =
  | 'living'
  | 'bedroom'
  | 'office_home'
  | 'kitchen'
  | 'hall'
  | 'office_com'
  | 'restaurant'
  | 'hotel'

export type PaintingStyle =
  | 'loft'
  | 'minimal'
  | 'modern'
  | 'scandi'
  | 'artdeco'
  | 'japandi'

export type PaintingColor =
  | 'bw'
  | 'grey'
  | 'beige'
  | 'terracotta'
  | 'blue'
  | 'green'
  | 'gold'

export type PaintingContrast = 'calm' | 'medium' | 'accent'
export type PaintingOccasion = 'gift' | 'renovation' | 'office'

export interface PaintingPrices {
  S?:     number  // 80×120
  M?:     number  // 100×150
  SQ100?: number  // 100×100
  SQ120?: number  // 120×120
  L?:     number  // 120×180
  H?:     number  // 180×90
  XL100?: number  // 100×200
  XL120?: number  // 120×240
}

export interface Painting {
  id:             string
  slug:           string
  title:          string
  description:    string
  image:          string
  images?:        string[]
  category:       PaintingCategory[]
  room:           PaintingRoom[]
  style:          PaintingStyle[]
  color:          PaintingColor[]
  contrast:       PaintingContrast
  orientation:    PaintingOrientation
  occasion?:      PaintingOccasion[]
  prices:         PaintingPrices
  bestseller?:    boolean
  isNew?:         boolean
  ageRestricted?: boolean
  available:      boolean
}

// ============================================================
//  ФОРМАТЫ — реальные размеры и цены MoodSpace
// ============================================================

export const FORMATS: Record<PaintingFormat, {
  label: string
  size: string
  width: number
  height: number
  price: number
  orientation: PaintingOrientation
}> = {
  S:     { label: 'S',     size: '80 × 120 см',  width: 80,  height: 120, price: 8990,  orientation: 'vertical' },
  M:     { label: 'M',     size: '100 × 150 см', width: 100, height: 150, price: 12390, orientation: 'vertical' },
  SQ100: { label: 'SQ',    size: '100 × 100 см', width: 100, height: 100, price: 8990,  orientation: 'square' },
  SQ120: { label: 'SQ+',   size: '120 × 120 см', width: 120, height: 120, price: 11990, orientation: 'square' },
  L:     { label: 'L',     size: '120 × 180 см', width: 120, height: 180, price: 15690, orientation: 'vertical' },
  H:     { label: 'H',     size: '180 × 90 см',  width: 180, height: 90,  price: 13290, orientation: 'horizontal' },
  XL100: { label: 'XL',    size: '100 × 200 см', width: 100, height: 200, price: 16590, orientation: 'vertical' },
  XL120: { label: 'XXL',   size: '120 × 240 см', width: 120, height: 240, price: 21990, orientation: 'vertical' },
}

// Почему такая цена — объяснение для каждого формата
export const FORMAT_WHY: Record<PaintingFormat, string> = {
  S:     'Хлопковый холст 380 г/м² · Подрамник из массива · Крепёж в комплекте',
  M:     'Хлопковый холст 380 г/м² · Усиленный подрамник · Крепёж в комплекте',
  SQ100: 'Квадратный формат · Холст 380 г/м² · Подрамник из массива',
  SQ120: 'Квадратный формат · Холст 380 г/м² · Двойное усиление подрамника',
  L:     'Крупный формат · Холст 380 г/м² · Усиленный подрамник 40мм · Крепёж',
  H:     'Горизонтальный формат · Холст 380 г/м² · Усиленный подрамник',
  XL100: 'Очень крупный формат · Холст 380 г/м² · Профессиональный подрамник',
  XL120: 'Максимальный формат · Холст 380 г/м² · Архитектурный подрамник 50мм',
}

// ============================================================
//  КАТАЛОГ КАРТИН
//  Замени placeholder-данные на реальные когда загрузишь фото
// ============================================================

export const paintings: Painting[] = [

  {
    id: '001',
    slug: 'okhra-no3',
    title: 'Охра №3',
    description: 'Тёплая абстракция в золотисто-бежевых тонах. Создаёт атмосферу уюта.',
    image: '/images/paintings/abstract-001.webp',
    category: ['bestsellers', 'abstract'],
    room: ['living', 'bedroom'],
    style: ['modern', 'scandi'],
    color: ['beige', 'gold'],
    contrast: 'calm',
    orientation: 'vertical',
    occasion: ['renovation', 'gift'],
    prices: { S: 8990, M: 12390, L: 15690, XL120: 21990 },
    bestseller: true,
    available: true,
  },

  {
    id: '002',
    slug: 'monolith',
    title: 'Монолит',
    description: 'Строгая вертикальная композиция в чёрно-белой гамме.',
    image: '/images/paintings/bw-001.webp',
    category: ['bestsellers', 'bw', 'minimal'],
    room: ['office_home', 'living', 'office_com'],
    style: ['loft', 'minimal'],
    color: ['bw'],
    contrast: 'accent',
    orientation: 'vertical',
    occasion: ['office', 'renovation'],
    prices: { S: 8990, M: 12390, SQ120: 11990, L: 15690, XL100: 16590, XL120: 21990 },
    bestseller: true,
    available: true,
  },

  {
    id: '003',
    slug: 'terracotta-wave',
    title: 'Терракота. Волна',
    description: 'Плавные формы в терракотово-охристой палитре.',
    image: '/images/paintings/abstract-002.webp',
    category: ['abstract'],
    room: ['living', 'kitchen', 'hall'],
    style: ['modern', 'scandi'],
    color: ['terracotta', 'beige'],
    contrast: 'medium',
    orientation: 'horizontal',
    prices: { H: 13290, M: 12390, L: 15690 },
    isNew: true,
    available: true,
  },

  {
    id: '004',
    slug: 'forest-depth',
    title: 'Глубина леса',
    description: 'Тёмная зелень и туман. Умиротворение в любом пространстве.',
    image: '/images/paintings/nature-001.webp',
    category: ['nature'],
    room: ['bedroom', 'living', 'office_home'],
    style: ['scandi', 'japandi'],
    color: ['green'],
    contrast: 'calm',
    orientation: 'vertical',
    prices: { S: 8990, M: 12390, L: 15690, XL100: 16590, XL120: 21990 },
    available: true,
  },

  {
    id: '005',
    slug: 'urban-geometry',
    title: 'Городская геометрия',
    description: 'Архитектурные линии мегаполиса. Для современных пространств.',
    image: '/images/paintings/urban-001.webp',
    category: ['urban', 'business'],
    room: ['office_com', 'office_home', 'hotel'],
    style: ['loft', 'modern'],
    color: ['grey', 'bw'],
    contrast: 'medium',
    orientation: 'horizontal',
    occasion: ['office'],
    prices: { H: 13290, SQ120: 11990, L: 15690, XL120: 21990 },
    available: true,
  },

  {
    id: '006',
    slug: 'gold-square',
    title: 'Золотой квадрат',
    description: 'Арт-деко вдохновение. Геометрия и золото.',
    image: '/images/paintings/artdeco-001.webp',
    category: ['artdeco', 'bestsellers'],
    room: ['living', 'hotel', 'restaurant'],
    style: ['artdeco'],
    color: ['gold', 'beige'],
    contrast: 'accent',
    orientation: 'square',
    prices: { SQ100: 8990, SQ120: 11990 },
    available: true,
  },

]

// ============================================================
//  ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ============================================================

export function getAvailablePaintings(): Painting[] {
  return paintings.filter(p => p.available)
}

export function getPaintingBySlug(slug: string): Painting | undefined {
  return paintings.find(p => p.slug === slug)
}

export function getAvailableFormats(painting: Painting): PaintingFormat[] {
  return (Object.keys(painting.prices) as PaintingFormat[]).filter(
    f => painting.prices[f] !== undefined
  )
}

export function getMinPrice(painting: Painting): number {
  return Math.min(...Object.values(painting.prices).filter(Boolean) as number[])
}

export function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₽'
}

// ============================================================
//  МЕТАДАННЫЕ ФИЛЬТРОВ
// ============================================================

export const FILTER_LABELS = {
  category: {
    bestsellers: 'Бестселлеры',
    abstract:    'Абстракция',
    minimal:     'Минимализм',
    nature:      'Природа',
    urban:       'Урбан',
    classic:     'Классика',
    bw:          'Ч/Б графика',
    texture:     'Текстуры',
    japandi:     'Japandi',
    artdeco:     'Арт-деко',
    business:    'Для бизнеса',
    erotic:      '18+',
    custom:      'Под заказ',
  },
  room: {
    living:      'Гостиная',
    bedroom:     'Спальня',
    office_home: 'Кабинет',
    kitchen:     'Кухня',
    hall:        'Прихожая',
    office_com:  'Офис',
    restaurant:  'Ресторан',
    hotel:       'Отель',
  },
  style: {
    loft:    'Лофт',
    minimal: 'Минимализм',
    modern:  'Современный',
    scandi:  'Сканди',
    artdeco: 'Арт-деко',
    japandi: 'Japandi',
  },
  color: {
    bw:         'Ч/Б',
    grey:       'Серый',
    beige:      'Беж',
    terracotta: 'Терракота',
    blue:       'Синий',
    green:      'Зелёный',
    gold:       'Золото',
  },
  contrast: {
    calm:   'Спокойный',
    medium: 'Средний',
    accent: 'Акцентный',
  },
  orientation: {
    vertical:   'Вертикаль',
    horizontal: 'Горизонталь',
    square:     'Квадрат',
  },
  occasion: {
    gift:       'Подарок',
    renovation: 'Новый ремонт',
    office:     'В офис',
  },
} as const
