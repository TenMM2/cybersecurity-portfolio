import { Box, Moon, Sun } from 'lucide-react'
import { LanguageToggle } from '../../components/LanguageToggle'
import { focusRing, secondaryButton, textLink } from '../../components/styles'
import type { Content } from '../../i18n/content'
import { usePortfolioStore } from '../../store/usePortfolioStore'

function ThemeToggle({ t }: { t: Content }) {
  const theme = usePortfolioStore((s) => s.theme)
  const toggleTheme = usePortfolioStore((s) => s.toggleTheme)
  const Icon = theme === 'dark' ? Sun : Moon

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
      className={`${secondaryButton} w-10 px-0!`}
    >
      <Icon aria-hidden="true" className="size-4 text-accent" />
    </button>
  )
}

export function Header({ t }: { t: Content }) {
  const setMode = usePortfolioStore((s) => s.setMode)
  const links = [
    ['projects', t.nav.projects],
    ['workflow', t.nav.workflow],
    ['experience', t.nav.experience],
    ['education', t.nav.education],
    ['contact', t.nav.contact],
  ]

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page/95">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 sm:px-6">
        <a href="#top" className={`flex h-14 items-center rounded font-display text-lg font-bold tracking-tight ${focusRing}`}>
          Saúl<span className="text-accent">.</span>
        </a>

        <nav aria-label={t.nav.label} className="order-last w-full overflow-x-auto md:order-none md:w-auto">
          <ul className="flex justify-between gap-1.5 py-2 md:justify-start md:gap-7">
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={`${textLink} py-1 whitespace-nowrap max-sm:text-xs`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle label={t.nav.languageToggle} />
          <ThemeToggle t={t} />
          <button type="button" onClick={() => setMode('3d')} aria-label={t.nav.workspace} className={`${secondaryButton} px-3`}>
            <Box aria-hidden="true" className="size-4 text-accent" />
            <span className="hidden whitespace-nowrap sm:inline">{t.nav.workspace}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
