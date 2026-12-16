/** EN <-> ID page pairs for hreflang and the header language switcher. */
export const LANGUAGE_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['/', '/id'],
  ['/villa-hotel-partners', '/id/mitra-villa'],
  ['/pricing', '/id/harga'],
  ['/group-sessions', '/id/sesi-grup'],
  ['/programmes', '/id/paket-personal'],
  ['/solutions', '/id/solusi'],
  ['/solutions/corporate', '/id/solusi/perusahaan'],
  ['/solutions/retreats', '/id/solusi/retreat'],
  ['/solutions/property-managers', '/id/solusi/property-manager'],
  ['/solutions/travel-agencies', '/id/solusi/agen-perjalanan'],
  ['/solutions/remote-indonesia', '/id/solusi/remote-indonesia'],
]

export const ID_PAGE_PATHS = LANGUAGE_PAIRS.map(([, id]) => id).filter((path) => path !== '/id' && path !== '/id/mitra-villa')

const clean = (pathname: string) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname) || '/'

export function isIndonesianPath(pathname: string) {
  const path = clean(pathname)
  return path === '/id' || path.startsWith('/id/')
}

/** Language pair for a path, if it has a counterpart in the other language. */
export function languagePairFor(pathname: string) {
  const path = clean(pathname)
  return LANGUAGE_PAIRS.find(([en, id]) => en === path || id === path)
}

/** Target of the EN and ID switcher links: the counterpart page, else the other language's homepage. */
export function languageSwitchTargets(pathname: string) {
  const pair = languagePairFor(pathname)
  return { en: pair ? pair[0] : '/', id: pair ? pair[1] : '/id' }
}
