'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  type Painting,
  type PaintingFormat,
  FORMATS,
  getAvailableFormats,
  formatPrice,
} from '@/data/paintings'

interface PaintingCardProps {
  painting: Painting
  priority?: boolean
}

export function PaintingCard({ painting, priority = false }: PaintingCardProps) {
  const formats = getAvailableFormats(painting)
  const [selectedFormat, setSelectedFormat] = useState<PaintingFormat>(formats[0])
  const [hovered, setHovered] = useState(false)

  const currentPrice = painting.prices[selectedFormat] ?? 0
  const currentFormat = FORMATS[selectedFormat]

  return (
    <article
      className="group bg-white border border-line overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ФОТО */}
      <Link href={`/catalog/${painting.slug}`} className="block relative overflow-hidden bg-[#F0EBE1]" style={{ aspectRatio: '4/3' }}>

        {/* Плашки */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {painting.bestseller && (
            <span className="bg-gold text-dark text-[8px] tracking-[2px] uppercase px-2.5 py-1 font-body font-medium">
              Хит
            </span>
          )}
          {painting.isNew && (
            <span className="bg-dark text-cream text-[8px] tracking-[2px] uppercase px-2.5 py-1 font-body">
              Новинка
            </span>
          )}
          {painting.ageRestricted && (
            <span className="bg-[#8C4A4A] text-white text-[8px] tracking-[1px] uppercase px-2.5 py-1 font-body">
              18+
            </span>
          )}
        </div>

        {/* Фото */}
        <Image
          src={painting.image}
          alt={`${painting.title} — крупноформатная картина для интерьера MoodSpace`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover transition-transform duration-700 ${hovered ? 'scale-105' : 'scale-100'}`}
          priority={priority}
        />

        {/* Оверлей при hover — кнопка */}
        <div className={`absolute inset-0 bg-dark/50 flex items-center justify-center transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <span className="border border-cream text-cream font-body text-[9px] tracking-[3px] uppercase px-6 py-3">
            Подробнее
          </span>
        </div>
      </Link>

      {/* КОНТЕНТ */}
      <div className="flex flex-col flex-1 p-5">

        {/* Название */}
        <Link href={`/catalog/${painting.slug}`}>
          <h3 className="font-display text-xl font-light text-dark mb-1 hover:text-gold transition-colors leading-tight">
            {painting.title}
          </h3>
        </Link>

        {/* Описание */}
        <p className="text-[12px] text-grey font-light leading-relaxed mb-4 flex-1 line-clamp-2">
          {painting.description}
        </p>

        {/* ВЫБОР ФОРМАТА */}
        <div className="mb-4">
          <div className="text-[8px] tracking-[3px] uppercase text-grey mb-2 font-body">
            Формат
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {formats.map(fmt => (
              <button
                key={fmt}
                onClick={() => setSelectedFormat(fmt)}
                className={`
                  px-3 py-1.5 text-[10px] tracking-[1.5px] uppercase font-body
                  border transition-all duration-200 font-medium
                  ${selectedFormat === fmt
                    ? 'bg-dark text-cream border-dark'
                    : 'bg-transparent text-grey border-line hover:border-dark hover:text-dark'
                  }
                `}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        {/* РАЗМЕР ВЫБРАННОГО ФОРМАТА */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-line">
          <div>
            <div className="text-[8px] tracking-[2px] uppercase text-grey mb-0.5 font-body">Размер</div>
            <div className="font-body text-[13px] text-dark">{currentFormat.size}</div>
          </div>

          {/* Визуализация масштаба — человек и картина */}
          <ScaleVisualizer format={selectedFormat} orientation={painting.orientation} />
        </div>

        {/* ЦЕНА И КНОПКА */}
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-[8px] tracking-[2px] uppercase text-grey mb-0.5 font-body">Стоимость</div>
            <div className="font-display text-2xl font-light text-dark leading-none">
              {formatPrice(currentPrice)}
            </div>
            <div className="text-[10px] text-grey/60 mt-0.5 font-body">Холст · Подрамник · Доставка</div>
          </div>

          <Link
            href={`/catalog/${painting.slug}?format=${selectedFormat}`}
            className="flex-shrink-0 bg-gold text-dark font-body text-[9px] tracking-[2px] uppercase px-5 py-3 hover:bg-[#D4B47B] transition-colors"
          >
            Заказать
          </Link>
        </div>
      </div>
    </article>
  )
}

// ── ВИЗУАЛИЗАТОР МАСШТАБА ────────────────────────────────────

function ScaleVisualizer({ format, orientation }: {
  format: PaintingFormat
  orientation: string
}) {
  // Пропорции холста относительно силуэта человека (170 см)
  const scaleData: Record<PaintingFormat, { canvasW: number; canvasH: number; label: string }> = {
    S:  { canvasW: 18, canvasH: 27, label: '80×120' },
    M:  { canvasW: 22, canvasH: 33, label: '100×150' },
    SQ: { canvasW: 26, canvasH: 26, label: '120×120' },
    L:  { canvasW: 26, canvasH: 40, label: '120×180' },
    XL: { canvasW: 26, canvasH: 53, label: '120×240' },
  }

  const { canvasW, canvasH, label } = scaleData[format]

  return (
    <div className="flex flex-col items-center gap-1" title={`Размер ${label} см рядом с человеком 170 см`}>
      <svg width="56" height="60" viewBox="0 0 56 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Пол */}
        <line x1="0" y1="58" x2="56" y2="58" stroke="#E0DBD0" strokeWidth="1"/>

        {/* Человек — силуэт 170 см */}
        <g opacity="0.25">
          {/* Голова */}
          <circle cx="44" cy="10" r="4" fill="#1A1A18"/>
          {/* Тело */}
          <line x1="44" y1="14" x2="44" y2="34" stroke="#1A1A18" strokeWidth="2" strokeLinecap="round"/>
          {/* Руки */}
          <line x1="44" y1="20" x2="38" y2="28" stroke="#1A1A18" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="44" y1="20" x2="50" y2="28" stroke="#1A1A18" strokeWidth="1.5" strokeLinecap="round"/>
          {/* Ноги */}
          <line x1="44" y1="34" x2="40" y2="58" stroke="#1A1A18" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="44" y1="34" x2="48" y2="58" stroke="#1A1A18" strokeWidth="1.5" strokeLinecap="round"/>
        </g>

        {/* Картина — масштабируется */}
        <rect
          x={4}
          y={58 - canvasH}
          width={canvasW}
          height={canvasH}
          fill="rgba(196,164,107,0.15)"
          stroke="#C4A46B"
          strokeWidth="1"
        />
        {/* Крест внутри — имитация картины */}
        <line
          x1={4} y1={58 - canvasH}
          x2={4 + canvasW} y2={58}
          stroke="rgba(196,164,107,0.3)" strokeWidth="0.5"
        />
        <line
          x1={4 + canvasW} y1={58 - canvasH}
          x2={4} y2={58}
          stroke="rgba(196,164,107,0.3)" strokeWidth="0.5"
        />
      </svg>
      <span className="text-[8px] tracking-[1px] text-grey/50 font-body">{label} см</span>
    </div>
  )
}
