import { X } from 'lucide-react'
import { LanguageToggle } from '../../components/LanguageToggle'
import { button, secondaryButton } from '../../components/styles'
import type { Content } from '../../i18n/content'
import { usePortfolioStore, type CameraView } from '../../store/usePortfolioStore'
import { AI_ACCENT, PROFILE_ACCENT, PROJECTS_ACCENT } from './theme'

const VIEWS: { view: CameraView; color: string }[] = [
  { view: 'overview', color: '#64748b' },
  { view: 'projects', color: PROJECTS_ACCENT.main },
  { view: 'ai-pipeline', color: AI_ACCENT.main },
  { view: 'contact', color: PROFILE_ACCENT.main },
]

export function Hud({ t }: { t: Content }) {
  const setMode = usePortfolioStore((s) => s.setMode)
  const activeCamera = usePortfolioStore((s) => s.activeCamera)
  const setActiveCamera = usePortfolioStore((s) => s.setActiveCamera)

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 border-b border-line bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
        <h1 className="truncate text-sm font-semibold text-fg">
          Saúl <span className="font-normal text-muted">· {t.workspace.title}</span>
        </h1>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle label={t.nav.languageToggle} />
          <button type="button" autoFocus onClick={() => setMode('2d')} className={`${secondaryButton} bg-white px-3`}>
            <X aria-hidden="true" className="size-4 text-accent" />
            <span className="whitespace-nowrap">{t.workspace.exit}</span>
          </button>
        </div>
      </header>

      <nav aria-label={t.workspace.camerasLabel} className="absolute inset-x-0 bottom-4 z-20 flex justify-center px-2">
        <ul className="flex max-w-full overflow-x-auto rounded-full border border-line bg-white/85 p-1 shadow-lg backdrop-blur sm:gap-1">
          {VIEWS.map(({ view, color }) => (
            <li key={view}>
              <button
                type="button"
                aria-pressed={activeCamera === view}
                onClick={() => setActiveCamera(view)}
                className={`${button} !rounded-full !px-2.5 whitespace-nowrap sm:!px-4 ${
                  activeCamera === view ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                {t.workspace.cameras[view]}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
