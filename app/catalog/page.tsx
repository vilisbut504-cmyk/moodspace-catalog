'use client'

import { useMemo, useState } from 'react'
import { PaintingCard } from '@/components/catalog/PaintingCard'
import { FilterPanel } from '@/components/catalog/FilterPanel'
import { useFilters } from '@/lib/useFilters'
import { getAvailablePaintings, FILTER_LABELS } from '@/data/paintings'
import type { PaintingCategory } from '@/data/paintings'

const CATEGORY_ORDER: PaintingCategory[] = [
  'bestsellers', 'abstract', 'minimal', 'nature',
  'urban', 'classic', 'bw', 'texture', 'japandi', 'artdeco', 'business',
]

type SortOption = 'default' | 'price_asc' | 'price_desc' | 'new'

export default function CatalogPage() {
  const allPaintings = useMemo(() => getAvailablePaintings(), [])
  const { filters, filtered, activeCount, toggle, setSearch, reset } = useFilters(allPaintings)
  const [sort, setSort] = useState<SortOption>('default')
  const [activeCategory, setActiveCategory] = useState<PaintingCategory | 'all'>('all')

  // Применяем категорию-таб поверх фильтров
  const displayPaintings = useMemo(() => {
    let list = filtered
    if (activeCategory !== 'all') {
      list = list.filter(p => p.category.includes(activeCategory))
    }

    // Сортировка
    switch (sort) {
      case 'price_asc':
        return [...list].sort((a, b) => Math.min(...Object.values(a.prices)) - Math.min(...Object.values(b.prices)))
      case 'price_desc':
        return [...list].sort((a, b) => Math.min(...Object.values(b.prices)) - Math.min(...Object.values(a.prices)))
      case 'new':
        return [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
      default:
        return list
    }
  }, [filtered, activeCategory, sort])

  return (
    <main className="min-h-screen bg-cream">

      {/* ── ШАПКА КАТАЛОГА ── */}
      <div className="bg-dark text-cream">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
          <p className="text-[9px] tracking-[5px] uppercase text-gold mb-3 font-body flex items-center gap-3">
            <span className="w-8 h-px bg-gold inline-block" />
            Каталог работ
          </p>
          <h1 className="font-display text-5xl lg:text-7xl font-light text-cream mb-4 leading-none">
            Коллекция
          </h1>
          <p className="font-body font-light text-[15px] text-cream/50 max-w-md">
            {allPaintings.length} работ · Форматы от 80×120 до 120×240 см · Производство 3–7 дней
          </p>
        </div>
      </div>

      {/* ── КАТЕГОРИИ-ТАБЫ ── */}
      <div className="sticky top-0 z-30 bg-cream border-b border-line shadow-sm">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="flex gap-0 overflow-x-auto scrollbar-hide -mb-px">
            <CategoryTab
              label="Все"
              active={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
            />
            {CATEGORY_ORDER.map(cat => (
              <CategoryTab
                key={cat}
                label={FILTER_LABELS.category[cat]}
                active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── ОСНОВНАЯ ЗОНА ── */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-8">
        <div className="flex gap-10 items-start">

          {/* Фильтры */}
          <FilterPanel
            filters={filters}
            activeCount={activeCount}
            toggle={toggle}
            setSearch={setSearch}
            reset={reset}
            total={allPaintings.length}
            filtered={displayPaintings.length}
          />

          {/* Каталог */}
          <div className="flex-1 min-w-0">

            {/* Тулбар */}
            <div className="flex items-center justify-between mb-6">
              <div className="font-body text-[13px] text-grey">
                {activeCount > 0 && (
                  <span className="text-gold mr-2">{activeCount} фильтр{activeCount > 1 ? 'а' : ''} ·</span>
                )}
                {displayPaintings.length} работ
              </div>
              <select
                value={sort}
                onChange={e => setSort(e.target.value as SortOption)}
                className="bg-white border border-line text-[12px] font-body text-dark px-4 py-2 focus:outline-none focus:border-gold cursor-pointer"
              >
                <option value="default">По умолчанию</option>
                <option value="price_asc">Сначала дешевле</option>
                <option value="price_desc">Сначала дороже</option>
                <option value="new">Сначала новинки</option>
              </select>
            </div>

            {/* Сетка */}
            {displayPaintings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
                {displayPaintings.map((painting, i) => (
                  <PaintingCard
                    key={painting.id}
                    painting={painting}
                    priority={i < 6}
                  />
                ))}
              </div>
            ) : (
              <EmptyState onReset={reset} />
            )}

          </div>
        </div>
      </div>
    </main>
  )
}

// ── ВСПОМОГАТЕЛЬНЫЕ ──────────────────────────────────────────

function CategoryTab({ label, active, onClick }: {
  label: string; active: boolean; onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex-shrink-0 px-5 py-4 text-[10px] tracking-[2px] uppercase font-body
        border-b-2 transition-all duration-200 whitespace-nowrap
        ${active
          ? 'border-gold text-dark font-medium'
          : 'border-transparent text-grey hover:text-dark hover:border-line'
        }
      `}
    >
      {label}
    </button>
  )
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 border border-line flex items-center justify-center mb-6">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3 9L12 3L21 9V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V9Z"
            stroke="#C4A46B" strokeWidth="1.2"/>
          <path d="M9 21V12H15V21" stroke="#C4A46B" strokeWidth="1.2"/>
        </svg>
      </div>
      <div className="font-display text-2xl font-light text-dark mb-2">Ничего не найдено</div>
      <p className="font-body text-[13px] text-grey mb-6 max-w-xs">
        Попробуйте изменить или сбросить фильтры
      </p>
      <button onClick={onReset} className="btn-outline">
        Сбросить фильтры
      </button>
    </div>
  )
}
