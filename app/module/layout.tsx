import { CatalogFilters } from './filters'

export default function ModuleLayout({ children }: { children: React.ReactNode }) {
  return <CatalogFilters>{children}</CatalogFilters>
}
