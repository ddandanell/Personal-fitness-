import { Link } from 'react-router'

export function LanguageCorner({
  isId,
  switchTo,
  onNavigate,
}: {
  isId: boolean
  switchTo: { en: string; id: string }
  onNavigate?: () => void
}) {
  const current = isId ? 'id' : 'en'
  return (
    <div className="pf-lang-pill" role="group" aria-label={isId ? 'Pilih bahasa' : 'Language'}>
      {(['en', 'id'] as const).map((lang) => {
        const label = lang.toUpperCase()
        const name = lang === 'en' ? 'English' : 'Bahasa Indonesia'
        return lang === current ? (
          <span key={lang} className="pf-lang-option" lang={lang} aria-current="true">
            {label}<span className="sr-only"> – {name}</span>
          </span>
        ) : (
          <Link key={lang} className="pf-lang-option" to={switchTo[lang]} hrefLang={lang} lang={lang} onClick={onNavigate}>
            {label}<span className="sr-only"> – {name}</span>
          </Link>
        )
      })}
    </div>
  )
}
