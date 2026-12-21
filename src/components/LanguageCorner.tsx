import { Globe, X } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router'

const STORAGE_KEY = 'pf-lang-visit'

function subscribe() {
  return () => {}
}

function firstVisitSnapshot() {
  try {
    return !window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return false
  }
}

export function LanguageCorner({
  isId,
  switchTo,
  menuOpen,
  onNavigate,
}: {
  isId: boolean
  switchTo: { en: string; id: string }
  menuOpen: boolean
  onNavigate: () => void
}) {
  const firstVisit = useSyncExternalStore(subscribe, firstVisitSnapshot, () => false)
  const [dismissed, setDismissed] = useState(false)
  const promptOpen = firstVisit && !dismissed
  const current = isId ? 'ID' : 'EN'
  const nextHref = isId ? switchTo.en : switchTo.id
  const nextLabel = isId ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'

  const remember = (value: string) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* The toggle still works when storage is unavailable. */
    }
    setDismissed(true)
  }

  return (
    <div className="lang-corner">
      <Link
        to={nextHref}
        hrefLang={isId ? 'en' : 'id'}
        lang={isId ? 'en' : 'id'}
        className="lang-corner-toggle"
        aria-label={nextLabel}
        onClick={() => {
          remember(isId ? 'en' : 'id')
          onNavigate()
        }}
      >
        <Globe size={15} aria-hidden="true" />
        <span>{current}</span>
      </Link>
      {promptOpen && !menuOpen && (
        <div className="lang-corner-pop" role="dialog" aria-labelledby="lang-corner-title">
          <div className="lang-corner-pop-head">
            <p id="lang-corner-title">{isId ? 'English atau Bahasa Indonesia?' : 'English or Bahasa Indonesia?'}</p>
            <button type="button" className="lang-corner-dismiss" aria-label={isId ? 'Tutup' : 'Dismiss'} onClick={() => remember('dismissed')}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="lang-corner-choices">
            <Link
              to={switchTo.en}
              hrefLang="en"
              lang="en"
              className={'lang-corner-choice' + (!isId ? ' is-current' : '')}
              onClick={() => {
                remember('en')
                onNavigate()
              }}
            >
              English
            </Link>
            <Link
              to={switchTo.id}
              hrefLang="id"
              lang="id"
              className={'lang-corner-choice' + (isId ? ' is-current' : '')}
              onClick={() => {
                remember('id')
                onNavigate()
              }}
            >
              Bahasa Indonesia
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
