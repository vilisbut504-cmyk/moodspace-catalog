'use client'

import { useState } from 'react'
import { FILTER_LABELS, type PaintingFormat } from '@/data/paintings'
import type { ActiveFilters } from '@/lib/useFilters'

const COLOR_DOTS: Record<string, string> = {
  bw:         '#2A2A28',
  grey:       '#9B9B95',
  beige:      '#D4C4A8',
  terracotta: '#C47A5A',
  blue:       '#5A7A9A',
  green:      '#6A9A6A',
  gold:       '#C4A46B',
}

interface FilterPanelProps {
  filters:     ActiveFilters
  activeCount: number
  toggle:      (key: any, value: any) => void
  setSearch:   (q: string) => void
  reset:       () => void
  total:       number
  filtered:    number
}

export function FilterPanel({
  filters, activeCount, toggle, setSearch, reset, total, filtered,
}: FilterPanelProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* МОБИЛЬНАЯ КНОПКА */}
      <div className="lg:hidden flex items-center justify-between mb-4 sticky top-0 bg-cream z-20 py-3">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-3 border border-dark text-dark font-body text-[10px] tracking-[2px] uppercase px-5 py-3"
        >
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <line x1="0" y1="1" x2="16" y2="1" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="3" y1="6" x2="13" y2="6" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="6" y1="11" x2="10" y2="11" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
          Фильтры {activeCount > 0 && <span className="bg-gold text-dark w-5 h-5 flex items-center justify-center text-[10px] rounded-full">{activeCount}</span>}
        </button>
        <div className="text-[11px] text-grey font-body">
          {filtered} из {total} работ
        </div>
      </div>

      {/* ПАНЕЛЬ ФИЛЬТРОВ */}
      <aside className={`
        lg:block lg:w-64 lg:flex-shrink-0 lg:sticky lg:top-6 lg:self-start
        ${open ? 'block' : 'hidden'}
        bg-cream
      `}>

        {/* Заголовок */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-line">
          <div>
            <div className="text-[9px] tracking-[4px] uppercase text-gold font-body mb-0.5">Фильтры</div>
            <div className="font-display text-lg font-light">{filtered} работ</div>
          </div>
          {activeCount > 0 && (
            <button
              onClick={reset}
              className="text-[10px] tracking-[1px] text-grey hover:text-dark font-body underline underline-offset-2 transition-colors"
            >
              Сбросить
            </button>
          )}
        </div>

        {/* ПОИСК */}
        <div className="mb-6">
          <div className="text-[8px] tracking-[3px] uppercase text-grey mb-2 font-body">Поиск</div>
          <input
            type="text"
            placeholder="Название или стиль..."
            value={filters.search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white border border-line px-4 py-3 text-[13px] font-body font-light text-dark placeholder:text-grey/40 focus:outline-none focus:border-gold transition-colors"
          />
        </div>

        {/* КАТЕГОРИЯ */}
        <FilterSection title="Категория">
          {(Object.keys(FILTER_LABELS.category) as Array<keyof typeof FILTER_LABELS.category>).map(key => (
            <FilterChip
              key={key}
              label={FILTER_LABELS.category[key]}
              active={filters.category.includes(key as any)}
              onClick={() => toggle('category', key)}
            />
          ))}
        </FilterSection>

        {/* КОМНАТА */}
        <FilterSection title="Комната">
          {(Object.keys(FILTER_LABELS.room) as Array<keyof typeof FILTER_LABELS.room>).map(key => (
            <FilterChip
              key={key}
              label={FILTER_LABELS.room[key]}
              active={filters.room.includes(key as any)}
              onClick={() => toggle('room', key)}
            />
          ))}
        </FilterSection>

        {/* ЦВЕТ */}
        <FilterSection title="Цвет">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(FILTER_LABELS.color) as Array<keyof typeof FILTER_LABELS.color>).map(key => (
              <button
                key={key}
                onClick={() => toggle('color', key)}
                title={FILTER_LABELS.color[key]}
                className={`flex items-center gap-2 px-3 py-1.5 border text-[11px] font-body transition-all
                  ${filters.color.includes(key as any)
                    ? 'border-gold bg-gold/10 text-dark'
                    : 'border-line text-grey hover:border-dark'
                  }`}
              >
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0 border border-white/50"
                  style={{ background: COLOR_DOTS[key] }}
                />
                {FILTER_LABELS.color[key]}
              </button>
            ))}
          </div>
        </FilterSection>

        {/* СТИЛЬ */}
        <FilterSection title="Стиль интерьера">
          {(Object.keys(FILTER_LABELS.style) as Array<keyof typeof FILTER_LABELS.style>).map(key => (
            <FilterChip
              key={key}
              label={FILTER_LABELS.style[key]}
              active={filters.style.includes(key as any)}
              onClick={() => toggle('style', key)}
            />
          ))}
        </FilterSection>

        {/* ФОРМАТ */}
        <FilterSection title="Формат холста">
          <div className="flex flex-wrap gap-1.5">
            {(['vertical', 'horizontal', 'square'] as const).map(key => (
              <FilterChip
                key={key}
                label={FILTER_LABELS.orientation[key]}
                active={filters.orientation.includes(key)}
                onClick={() => toggle('orientation', key)}
              />
            ))}
          </div>
        </FilterSection>

        {/* РАЗМЕР */}
        <FilterSection title="Размер">
          {(['S','M','SQ','L','XL'] as PaintingFormat[]).map(f => {
            const labels: Record<PaintingFormat, string> = {
              S: '80×120', M: '100×150', SQ: '120×120', L: '120×180', XL: '120×240'
            }
            return (
              <FilterChip
                key={f}
                label={labels[f]}
                active={filters.format.includes(f)}
                onClick={() => toggle('format', f)}
              />
            )
          })}
        </FilterSection>

        {/* КОНТРАСТ */}
        <FilterSection title="Контраст" last>
          {(Object.keys(FILTER_LABELS.contrast) as Array<keyof typeof FILTER_LABELS.contrast>).map(key => (
            <FilterChip
              key={key}
              label={FILTER_LABELS.contrast[key]}
              active={filters.contrast.includes(key as any)}
              onClick={() => toggle('contrast', key)}
            />
          ))}
        </FilterSection>

        {/* ПОВОД */}
        <FilterSection title="Повод" last>
          {(Object.keys(FILTER_LABELS.occasion) as Array<keyof typeof FILTER_LABELS.occasion>).map(key => (
            <FilterChip
              key={key}
              label={FILTER_LABELS.occasion[key]}
              active={filters.occasion.includes(key as any)}
              onClick={() => toggle('occasion', key)}
            />
          ))}
        </FilterSection>

      </aside>
    </>
  )
}

// ── ВСПОМОГАТЕЛЬНЫЕ КОМПОНЕНТЫ ───────────────────────────────

function FilterSection({ title, children, last = false }: {
  title: string
  children: React.ReactNode
  last?: boolean
}) {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className={`py-4 ${last ? '' : 'border-b border-line'}`}>
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-between w-full mb-3 group"
      >
        <span className="text-[9px] tracking-[3px] uppercase text-grey font-body">{title}</span>
        <span className={`text-gold transition-transform ${collapsed ? 'rotate-180' : ''}`}>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </span>
      </button>
      {!collapsed && (
        <div className="flex flex-wrap gap-1.5">
          {children}
        </div>
      )}
    </div>
  )
}

function FilterChip({ label, active, onClick }: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`
        px-3 py-1.5 text-[11px] font-body border transition-all duration-200
        ${active
          ? 'bg-dark text-cream border-dark'
          : 'bg-transparent text-grey border-line hover:border-dark hover:text-dark'
        }
      `}
    >
      {label}
    </button>
  )
}
