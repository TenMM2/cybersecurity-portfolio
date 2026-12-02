import { Html } from '@react-three/drei'
import { useContext, type ReactNode, type RefObject } from 'react'
import { textLink } from '../../components/styles'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, type Content } from '../../i18n/content'
import { PANEL_UNITS_PER_PIXEL, SCREEN_PIXELS } from './dimensions'
import { PanelLayerContext } from './panelLayer'

/** HTML placed in the 3D scene, sized in CSS pixels. */
function Panel({ children, interactive = false }: { children: ReactNode; interactive?: boolean }) {
  const layer = useContext(PanelLayerContext)

  return (
    <Html
      portal={(layer ?? undefined) as RefObject<HTMLElement> | undefined}
      transform
      distanceFactor={PANEL_UNITS_PER_PIXEL * 400}
      zIndexRange={[10, 0]}
      pointerEvents={interactive ? 'auto' : 'none'}
    >
      {children}
    </Html>
  )
}

export function MonitorPanel({ t }: { t: Content }) {
  return (
    <Panel>
      <div style={SCREEN_PIXELS} className="flex flex-col gap-4 overflow-hidden bg-zinc-950 p-6 text-zinc-100 select-none">
        <p className="text-lg font-semibold">
          Saúl <span className="font-normal text-sky-400">· {t.hero.eyebrow}</span>
        </p>
        <ul className="grid grid-cols-3 gap-3">
          {t.metrics.map((metric) => (
            <li key={metric.label} className="rounded-lg border border-zinc-800 px-4 py-3">
              <p className="text-3xl font-semibold text-sky-400 tabular-nums">{metric.value}</p>
              <p className="text-sm text-zinc-300">{metric.label}</p>
            </li>
          ))}
        </ul>
        <h2 className="text-sm font-medium tracking-wide text-zinc-400 uppercase">{t.projects.title}</h2>
        <ul className="grid flex-1 grid-cols-2 gap-3">
          {t.projects.items.map((project) => (
            <li key={project.title} className="flex flex-col justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 px-4">
              <p className="text-xs tracking-wide text-zinc-500 uppercase">{project.category}</p>
              <p className="mt-1 text-base leading-snug font-semibold">{project.title}</p>
              <p className="mt-1 text-sm text-sky-400">{project.impact}</p>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  )
}

export function WorkflowPanel({ t }: { t: Content }) {
  return (
    <Panel>
      <div className="w-[480px] rounded-xl border border-zinc-800 bg-zinc-950 p-5 text-zinc-100 select-none">
        <h2 className="text-lg font-semibold">{t.workflow.title}</h2>
        <ol className="mt-3 space-y-2">
          {t.workflow.steps.map((step, index) => (
            <li key={step.title} className="flex items-baseline gap-3 text-lg">
              <span className="font-mono text-sm text-sky-400">0{index + 1}</span>
              {step.title}
            </li>
          ))}
        </ol>
      </div>
    </Panel>
  )
}

export function ContactPanel({ t }: { t: Content }) {
  const links = [
    [t.footer.email, `mailto:${EMAIL}`],
    ['GitHub', GITHUB_URL],
    ['LinkedIn', LINKEDIN_URL],
  ]

  return (
    <Panel interactive>
      <div className="w-[360px] rounded-xl border border-zinc-800 bg-zinc-950 p-6 text-zinc-100">
        <h2 className="text-2xl font-semibold">{t.footer.title}</h2>
        <ul className="mt-4 space-y-3">
          {links.map(([label, href]) => {
            const external = href.startsWith('http')
            return (
              <li key={label}>
                <a
                  href={href}
                  {...(external && { target: '_blank', rel: 'noreferrer' })}
                  className={`${textLink} !text-lg`}
                >
                  {label}
                  {external && <span className="sr-only">{t.newTab}</span>}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </Panel>
  )
}
