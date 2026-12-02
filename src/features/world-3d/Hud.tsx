import { X } from 'lucide-react'
import { LanguageToggle } from '../../components/LanguageToggle'
import { button, secondaryButton } from '../../components/styles'
import type { Content } from '../../i18n/content'
import { usePortfolioStore, type CameraView } from '../../store/usePortfolioStore'

const VIEW_ORDER: CameraView[] = ['overview', 'projects', 'ai-pipeline', 'contact']

export function Hud({ t }: { t: Content }) {
  const setMode = usePortfolioStore((s) => s.setMode)
  const activeCamera = usePortfolioStore((s) => s.activeCamera)
  const setActiveCamera = usePortfolioStore((s) => s.setActiveCamera)

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950/85 px-4 py-2 backdrop-blur">
        <h1 className="truncate text-sm font-semibold">
          Saúl <span className="font-normal text-zinc-400">· {t.workspace.title}</span>
        </h1>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle label={t.nav.languageToggle} />
          <button type="button" autoFocus onClick={() => setMode('2d')} className={`${secondaryButton} px-3`}>
            <X aria-hidden="true" className="size-4 text-sky-400" />
            <span className="whitespace-nowrap">{t.workspace.exit}</span>
          </button>
        </div>
      </header>

      <nav aria-label={t.workspace.camerasLabel} className="absolute inset-x-0 bottom-4 z-20 flex justify-center px-2">
        <ul className="flex max-w-full overflow-x-auto rounded-full border border-zinc-800 bg-zinc-950/85 p-1 backdrop-blur sm:gap-1">
          {VIEW_ORDER.map((view) => (
            <li key={view}>
              <button
                type="button"
                aria-pressed={activeCamera === view}
                onClick={() => setActiveCamera(view)}
                className={`${button} !rounded-full !px-2.5 whitespace-nowrap sm:!px-4 ${
                  activeCamera === view ? 'bg-sky-400 text-zinc-950' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {t.workspace.cameras[view]}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
