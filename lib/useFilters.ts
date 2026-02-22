'use client'

import { useState, useMemo, useCallback } from 'react'
import type {
  Painting,
  PaintingCategory,
  PaintingRoom,
  PaintingStyle,
  PaintingColor,
  PaintingContrast,
  PaintingOrientation,
  PaintingOccasion,
  PaintingFormat,
} from '@/data/paintings'

export interface ActiveFilters {
  category:    PaintingCategory[]
  room:        PaintingRoom[]
  style:       PaintingStyle[]
  color:       PaintingColor[]
  contrast:    PaintingContrast[]
  orientation: PaintingOrientation[]
  occasion:    PaintingOccasion[]
  format:      PaintingFormat[]
  search:      string
}

const EMPTY_FILTERS: ActiveFilters = {
  category:    [],
  room:        [],
  style:       [],
  color:       [],
  contrast:    [],
  orientation: [],
  occasion:    [],
  format:      [],
  search:      '',
}

export function useFilters(allPaintings: Painting[]) {
  const [filters, setFilters] = useState<ActiveFilters>(EMPTY_FILTERS)

  // Подсчёт активных фильтров
  const activeCount = useMemo(() => {
    return Object.entries(filters).reduce((acc, [key, val]) => {
      if (key === 'search') return acc + (val ? 1 : 0)
      return acc + (val as string[]).length
    }, 0)
  }, [filters])

  // Переключение значения в массиве фильтров
  const toggle = useCallback(<K extends keyof Omit<ActiveFilters, 'search'>>(
    key: K,
    value: ActiveFilters[K][number]
  ) => {
    setFilters(prev => {
      const arr = prev[key] as string[]
      const exists = arr.includes(value as string)
      return {
        ...prev,
        [key]: exists
          ? arr.filter(v => v !== value)
          : [...arr, value],
      }
    })
  }, [])

  const setSearch = useCallback((q: string) => {
    setFilters(prev => ({ ...prev, search: q }))
  }, [])

  const reset = useCallback(() => setFilters(EMPTY_FILTERS), [])

  // Основная логика фильтрации
  const filtered = useMemo(() => {
    return allPaintings.filter(p => {

      // Поиск по названию и описанию
      if (filters.search) {
        const q = filters.search.toLowerCase()
        if (
          !p.title.toLowerCase().includes(q) &&
          !p.description.toLowerCase().includes(q)
        ) return false
      }

      // Категория
      if (filters.category.length > 0) {
        if (!filters.category.some(c => p.category.includes(c))) return false
      }

      // Комната
      if (filters.room.length > 0) {
        if (!filters.room.some(r => p.room.includes(r))) return false
      }

      // Стиль
      if (filters.style.length > 0) {
        if (!filters.style.some(s => p.style.includes(s))) return false
      }

      // Цвет
      if (filters.color.length > 0) {
        if (!filters.color.some(c => p.color.includes(c))) return false
      }

      // Контраст
      if (filters.contrast.length > 0) {
        if (!filters.contrast.includes(p.contrast)) return false
      }

      // Ориентация
      if (filters.orientation.length > 0) {
        if (!filters.orientation.includes(p.orientation)) return false
      }

      // Повод
      if (filters.occasion.length > 0) {
        if (!p.occasion) return false
        if (!filters.occasion.some(o => p.occasion!.includes(o))) return false
      }

      // Формат (есть ли нужный формат у картины)
      if (filters.format.length > 0) {
        if (!filters.format.some(f => p.prices[f] !== undefined)) return false
      }

      return true
    })
  }, [allPaintings, filters])

  return { filters, filtered, activeCount, toggle, setSearch, reset }
}
