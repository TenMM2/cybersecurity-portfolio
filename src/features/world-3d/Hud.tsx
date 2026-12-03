import { Box, Check, Compass } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { LanguageToggle } from '../../components/LanguageToggle'
import { button, focusRing, secondaryButton } from '../../components/styles'
import type { Content } from '../../i18n/content'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { useGameStore } from './gameStore'
import { ZONES } from './zones'

function TopBar({ t }: { t: Content }) {
  const setMode = usePortfolioStore((s) => s.setMode)
  const discovered = useGameStore((s) => s.discovered.length)

  return (
    <header className="absolute inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-line bg-white/90 px-3 py-2 shadow-sm sm:px-4">
      <h1 className="hidden truncate text-sm font-semibold text-fg md:block">
        Saúl <span className="font-normal text-muted">· {t.workspace.title}</span>
      </h1>
      <p role="status" className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium whitespace-nowrap text-slate-800">
        <Compass aria-hidden="true" className="size-4 text-indigo-600" />
        <span className="max-sm:sr-only">{t.workspace.discovered}:</span>
        <span className="tabular-nums">
          {discovered} / {ZONES.length}
        </span>
      </p>
      <div className="flex shrink-0 items-center gap-2">
        <LanguageToggle label={t.nav.languageToggle} />
        <button type="button" onClick={() => setMode('2d')} className={`${secondaryButton} bg-white px-3`}>
          <Box aria-hidden="true" className="size-4 text-accent" />
          <span className="whitespace-nowrap">{t.workspace.exit}</span>
        </button>
      </div>
    </header>
  )
}

function BottomBar({ t }: { t: Content }) {
  const nearZone = useGameStore((s) => s.nearZone)
  const discovered = useGameStore((s) => s.discovered)
  const teleport = useGameStore((s) => s.teleport)
  const panelOpen = useGameStore((s) => s.nearZone !== null && s.dismissed !== s.nearZone)
  const list = useRef<HTMLUListElement>(null)

  // On narrow screens the pills scroll sideways: keep the current zone in sight.
  useEffect(() => {
    const strip = list.current
    const current = strip?.querySelector<HTMLElement>('[aria-current]')
    if (!strip || !current) return
    const offset = current.getBoundingClientRect().left - strip.getBoundingClientRect().left
    strip.scrollBy({ left: offset - (strip.clientWidth - current.offsetWidth) / 2 })
  }, [nearZone])

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-2 z-30 flex flex-col items-center gap-1.5 px-2">
      <p
        className={`rounded-full bg-white/85 px-3 py-1 text-center text-xs font-medium text-slate-700 shadow-sm ${panelOpen ? 'max-md:hidden' : ''}`}
      >
        <span className="pointer-coarse:hidden">{t.workspace.hint}</span>
        <span className="hidden pointer-coarse:inline">{t.workspace.hintTouch}</span>
      </p>
      <nav aria-label={t.workspace.teleportLabel} className="pointer-events-auto max-w-full">
        <ul
          ref={list}
          className="flex touch-pan-x [scrollbar-width:none] overflow-x-auto rounded-full border border-line bg-white/95 p-1 shadow-lg">
          {ZONES.map((zone) => (
            <li key={zone.id}>
              <button
                type="button"
                aria-current={nearZone === zone.id ? 'location' : undefined}
                onClick={() => teleport(zone.id)}
                className={`${button} ${focusRing} !rounded-full !px-3 whitespace-nowrap focus-visible:!-outline-offset-2 ${
                  nearZone === zone.id ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: zone.color }} />
                {t.workspace.zones[zone.id]}
                {discovered.includes(zone.id) && <Check aria-hidden="true" className="size-3.5" />}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export function Hud({ t }: { t: Content }) {
  return (
    <>
      <TopBar t={t} />
      <BottomBar t={t} />
    </>
  )
}
