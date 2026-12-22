import { Link } from 'react-router'
import { LanguageCircleIcon } from '@hugeicons/core-free-icons'
import { AppIcon } from './AppIcon'

/**
 * Clean, always-visible inline language selector in the header navigation.
 * No first-visit pop-up dialog or floating overlay.
 */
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
  void menuOpen
  return (
    <div
      className="pf-lang-pill"
      role="group"
      aria-label={isId ? 'Pilih bahasa' : 'Language'}
    >
      <AppIcon icon={LanguageCircleIcon} size={15} />
      <Link
        to={switchTo.en}
        hrefLang="en"
        lang="en"
        className={'pf-lang-option' + (!isId ? ' is-active' : '')}
        aria-current={!isId ? 'true' : undefined}
        aria-label={isId ? 'Switch to English' : 'English (current language)'}
        onClick={onNavigate}
      >
        EN
      </Link>
      <Link
        to={switchTo.id}
        hrefLang="id"
        lang="id"
        className={'pf-lang-option' + (isId ? ' is-active' : '')}
        aria-current={isId ? 'true' : undefined}
        aria-label={isId ? 'Bahasa Indonesia (bahasa aktif)' : 'Ganti ke Bahasa Indonesia'}
        onClick={onNavigate}
      >
        ID
      </Link>
    </div>
  )
}
