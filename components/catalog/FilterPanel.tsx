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
      <div className="lg:hidden flex items-center justify-between mb-4 sticky top-0 bg-cream z-20 py-3">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-3 border border-dark text-dark font-body text-[10px] tracking-[2px] uppercase px-5 py-3"
        >
          Фильтры {activeCount > 0 && (
            <span className="bg-gold text-dark w-5 h-5 flex items-center justify-center text-[10px] rounded-full">
              {activeCount}
            </span>
          )}
        </button>
        <div className="text-[11px] text-grey font-body">{filtered} из {total} работ</div>
      </div>

      <aside className={`lg:block lg:w-64 lg:flex-shrink-0 lg:sticky lg:top-6 lg:self-start ${open ? 'block' : 'hidden'} bg-cream`}>

        <div className="flex items-center justify-between mb-6 pb-4 border-b border-line">
          <div>
            <div className="text-[9px] tracking-[4px] uppercase text-gold font-body mb-0.5">Фильтры</div>
            <div className="font-display text-lg font-light">{filtered} работ</div>
          </div>
          {activeCount > 0 && (
            <button onClick={reset} className="text-[10px] text-grey hover:text-dark font-body underline transition-colors">
              Сбросить
            </button>
          )}
        </div>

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

        <FilterSection title="Цвет">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(FILTER_LABELS.color) as Array<keyof typeof FILTER_LABELS.color>).map(key => (
              <button
                key={key}
                onClick={() => toggle('color', key)}
                className={`flex items-center gap-2 px-3 py-1.5 border text-[11px] font-body transition-all ${
                  filters.color.includes(key as any)
                    ? 'border-gold bg-gold/10 text-dark'
                    : 'border-line text-grey hover:border-dark'
                }`}
              >
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: COLOR_DOTS[key] }} />
                {FILTER_LABELS.color[key]}
              </button>
            ))}
          </div>
        </FilterSection>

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

        <FilterSection title="Формат холста">
          {(['vertical', 'horizontal', 'square'] as const).map(key => (
            <FilterChip
              key={key}
              label={FILTER_LABELS.orientation[key]}
              active={filters.orientation.includes(key)}
              onClick={() => toggle('orientation', key)}
            />
          ))}
        </FilterSection>

        <FilterSection title="Размер">
          {([
            { fmt: 'S'     as PaintingFormat, label: '80×120' },
            { fmt: 'M'     as PaintingFormat, label: '100×150' },
            { fmt: 'SQ100' as PaintingFormat, label: '100×100' },
            { fmt: 'SQ120' as PaintingFormat, label: '120×120' },
            { fmt: 'L'     as PaintingFormat, label: '120×180' },
            { fmt: 'H'     as PaintingFormat, label: '180×90'  },
            { fmt: 'XL100' as PaintingFormat, label: '100×200' },
            { fmt: 'XL120' as PaintingFormat, label: '120×240' },
          ]).map(({ fmt, label }) => (
            <FilterChip
              key={fmt}
              label={label}
              active={filters.format.includes(fmt)}
              onClick={() => toggle('format', fmt)}
            />
          ))}
        </FilterSection>

        <FilterSection title="Контраст">
          {(Object.keys(FILTER_LABELS.contrast) as Array<keyof typeof FILTER_LABELS.contrast>).map(key => (
            <FilterChip
              key={key}
              label={FILTER_LABELS.contrast[key]}
              active={filters.contrast.includes(key as any)}
              onClick={() => toggle('contrast', key)}
            />
          ))}
        </FilterSection>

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
        className="flex items-center justify-between w-full mb-3"
      >
        <span className="text-[9px] tracking-[3px] uppercase text-grey font-body">{title}</span>
        <span className={`text-gold transition-transform duration-200 ${collapsed ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {!collapsed && <div className="flex flex-wrap gap-1.5">{children}</div>}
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
      className={`px-3 py-1.5 text-[11px] font-body border transition-all duration-200 ${
        active
          ? 'bg-dark text-cream border-dark'
          : 'bg-transparent text-grey border-line hover:border-dark hover:text-dark'
      }`}
    >
      {label}
    </button>
  )
}
