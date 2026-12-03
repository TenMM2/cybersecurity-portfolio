import { Box, X } from 'lucide-react'
import { lazy, Suspense, useEffect } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { primaryButton, secondaryButton } from './components/styles'
import { Portfolio2D } from './features/portfolio-2d/Portfolio2D'
import { content, type Content } from './i18n/content'
import { usePortfolioStore } from './store/usePortfolioStore'

const WorkspaceScene = lazy(() => import('./features/world-3d/WorkspaceScene'))

function WorkspaceStatus({ t, title, detail }: { t: Content; title: string; detail?: string }) {
  const setMode = usePortfolioStore((s) => s.setMode)

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <Box aria-hidden="true" className="size-10 text-accent" />
      <h1 role="status" className="text-2xl font-semibold tracking-tight">
        {title}
      </h1>
      {detail && <p className="max-w-md text-muted">{detail}</p>}
      {detail && (
        // A failed download of the scene is cached by React.lazy, so only a reload retries it.
        <button type="button" onClick={() => window.location.reload()} className={`${secondaryButton} mt-4`}>
          {t.workspace.reload}
        </button>
      )}
      <button type="button" autoFocus onClick={() => setMode('2d')} className={`${primaryButton}`}>
        <X aria-hidden="true" className="size-4" />
        {t.workspace.exit}
      </button>
    </main>
  )
}

export default function App() {
  const lang = usePortfolioStore((s) => s.lang)
  const mode = usePortfolioStore((s) => s.mode)
  const theme = usePortfolioStore((s) => s.theme)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  if (mode === '3d') {
    const unavailable = (
      <WorkspaceStatus t={t} title={t.workspace.unavailable} detail={t.workspace.unavailableDetail} />
    )
    return (
      <ErrorBoundary fallback={unavailable}>
        <Suspense fallback={<WorkspaceStatus t={t} title={t.workspace.loading} />}>
          <WorkspaceScene />
        </Suspense>
      </ErrorBoundary>
    )
  }

  return <Portfolio2D t={t} lang={lang} />
}
