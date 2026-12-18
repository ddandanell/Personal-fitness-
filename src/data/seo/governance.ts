import governanceData from './seo-governance.json' with { type: 'json' }
import redirectsData from './seo-redirects.json' with { type: 'json' }

export type SeoStatus =
  | 'draft'
  | 'queued'
  | 'indexable'
  | 'noindex_parked'
  | 'redirected'
  | 'retired_410'

export interface SeoGovernanceEntry {
  path: string
  seo_status: SeoStatus
  redirect_to: string | null
  publish_priority: number
  created_at?: string
  reason?: string
}

export interface SeoRedirectEntry {
  source: string
  destination: string
  statusCode: 301 | 308
  includeTrailingSlash?: boolean
  reason?: string
}

export function normalizeSeoPath(rawPath: string): string {
  if (!rawPath) return '/'
  const noHash = rawPath.split('#')[0] || '/'
  const noQuery = noHash.split('?')[0] || '/'
  const withLeading = noQuery.startsWith('/') ? noQuery : '/' + noQuery
  return withLeading.length > 1 ? withLeading.replace(/\/+$/, '') : '/'
}

export const seoGovernanceEntries: readonly SeoGovernanceEntry[] = governanceData.routes as SeoGovernanceEntry[]
export const seoRedirectEntries: readonly SeoRedirectEntry[] = redirectsData.redirects as SeoRedirectEntry[]

const governanceByPath = new Map<string, SeoGovernanceEntry>()
for (const entry of seoGovernanceEntries) {
  governanceByPath.set(normalizeSeoPath(entry.path), entry)
}

export const indexablePathsSet: ReadonlySet<string> = new Set(
  seoGovernanceEntries.filter((e) => e.seo_status === 'indexable').map((e) => normalizeSeoPath(e.path)),
)

export const noindexParkedPathsSet: ReadonlySet<string> = new Set(
  seoGovernanceEntries
    .filter((e) => e.seo_status === 'noindex_parked' || e.seo_status === 'draft' || e.seo_status === 'queued')
    .map((e) => normalizeSeoPath(e.path)),
)

export const redirectedPathsMap: ReadonlyMap<string, string> = new Map(
  seoGovernanceEntries
    .filter((e) => e.seo_status === 'redirected' && e.redirect_to)
    .map((e) => [normalizeSeoPath(e.path), normalizeSeoPath(e.redirect_to as string)]),
)

export const retired410PathsSet: ReadonlySet<string> = new Set(
  seoGovernanceEntries.filter((e) => e.seo_status === 'retired_410').map((e) => normalizeSeoPath(e.path)),
)

export function getSeoGovernanceEntry(path: string): SeoGovernanceEntry | undefined {
  return governanceByPath.get(normalizeSeoPath(path))
}

export function getSeoStatus(path: string): SeoStatus | null {
  return getSeoGovernanceEntry(path)?.seo_status ?? null
}

export function isIndexablePath(path: string): boolean {
  const clean = normalizeSeoPath(path)
  const entry = governanceByPath.get(clean)
  if (entry) return entry.seo_status === 'indexable'
  return false
}

export function isNoindexParkedPath(path: string): boolean {
  const clean = normalizeSeoPath(path)
  const status = getSeoStatus(clean)
  return status === 'noindex_parked' || status === 'draft' || status === 'queued'
}

export function isRedirectedPath(path: string): boolean {
  return redirectedPathsMap.has(normalizeSeoPath(path))
}

export function isRetired410Path(path: string): boolean {
  return retired410PathsSet.has(normalizeSeoPath(path))
}

export function getRedirectTarget(path: string): string | null {
  return redirectedPathsMap.get(normalizeSeoPath(path)) ?? null
}

/**
 * Single governance gate for menus, grids, sitemaps, hreflang, and related clusters.
 * Only items whose resolved route has seo_status === 'indexable' pass through.
 */
export function whereIndexable<T>(
  items: readonly T[],
  getPath: (item: T) => string = (item) =>
    typeof item === 'string'
      ? item
      : (item as { path?: string; to?: string; href?: string }).path ??
        (item as { to?: string }).to ??
        (item as { href?: string }).href ??
        '',
): T[] {
  return items.filter((item) => isIndexablePath(getPath(item)))
}
