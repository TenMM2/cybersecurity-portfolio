import { usePortfolioStore } from '../store/usePortfolioStore'
import { secondaryButton } from './styles'

export function LanguageToggle({ label }: { label: string }) {
  const lang = usePortfolioStore((s) => s.lang)
  const toggleLang = usePortfolioStore((s) => s.toggleLang)

  return (
    <button type="button" onClick={toggleLang} aria-label={label} className={`${secondaryButton} px-3`}>
      <span className={lang === 'en' ? 'text-accent' : 'text-muted'}>EN</span>
      <span aria-hidden="true" className="text-line-strong">/</span>
      <span className={lang === 'es' ? 'text-accent' : 'text-muted'}>ES</span>
    </button>
  )
}
