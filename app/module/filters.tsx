'use client'

import { createContext, useContext, useState } from 'react'

function useFilters() {
  const [filter, setFilter] = useState('Alle')
  const [query, setQuery] = useState('')
  return { filter, setFilter, query, setQuery }
}

const FilterContext = createContext<ReturnType<typeof useFilters> | null>(null)

// The shared layout stays mounted while browsing details. Search terms stay in memory.
export function CatalogFilters({ children }: { children: React.ReactNode }) {
  const filters = useFilters()
  return <FilterContext.Provider value={filters}>{children}</FilterContext.Provider>
}

export function useCatalogFilters() {
  const filters = useContext(FilterContext)
  if (!filters) throw new Error('Modulkatalog ohne Filterkontext')
  return filters
}
