/** Readable HTML panel with the content of the zone the explorer is standing in. */
import { ArrowUpRight, Lock, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { focusRing } from '../../components/styles'
import { EmailActions } from '../../components/EmailActions'
import { GITHUB_URL, LINKEDIN_URL, type Content } from '../../i18n/content'
import { useGameStore } from './gameStore'
import { ZONES, type Zone } from './zones'

const linkButton = `inline-flex min-h-10 items-center gap-1.5 rounded-full bg-slate-900 px-4 text-sm font-medium text-white transition-colors hover:bg-slate-700 ${focusRing}`

function ExternalLink({ href, label, t }: { href: string; label: string; t: Content }) {
  const external = href.startsWith('http')
  return (
    <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })} className={linkButton}>
      {label}
      {external && (
        <>
          <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only">{t.newTab}</span>
        </>
      )}
    </a>
  )
}

function Heading({ children }: { children: ReactNode }) {
  return <h3 className="mt-5 text-xs font-semibold tracking-wide text-slate-500 uppercase">{children}</h3>
}

function ProjectDetails({ zone, index, t }: { zone: Zone; index: number; t: Content }) {
  const project = t.projects.items[index]
  return (
    <>
      <p className="text-xs font-semibold tracking-wide uppercase" style={{ color: zone.ink }}>
        {project.category}
      </p>
      <h2 className="mt-1 pr-10 text-xl leading-tight font-semibold">{project.title}</h2>
      <p className="mt-2 text-sm font-semibold" style={{ color: zone.ink }}>
        {project.impact}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.description}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.map((tag) => (
          <li key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-4">
        {project.link ? (
          <ExternalLink
            t={t}
            href={project.link.href}
            label={project.link.href === GITHUB_URL ? t.projects.viewProfile : t.projects.viewRepository}
          />
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-700">
            <Lock aria-hidden="true" className="size-3.5" />
            {t.projects.privateBadge}
          </span>
        )}
      </div>
    </>
  )
}

function AiLabDetails({ zone, t }: { zone: Zone; t: Content }) {
  return (
    <>
      <h2 className="pr-10 text-xl leading-tight font-semibold">{t.workflow.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.workflow.intro}</p>
      <ol className="mt-4 space-y-3">
        {t.workflow.steps.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span
              className="flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
              style={{ backgroundColor: `${zone.color}22`, color: zone.ink }}
            >
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-semibold">{step.title}</p>
              <p className="text-sm leading-snug text-slate-600">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}

function PortalDetails({ zone, t }: { zone: Zone; t: Content }) {
  return (
    <>
      <p className="text-xs font-semibold tracking-wide uppercase" style={{ color: zone.ink }}>
        {t.workspace.zones.portal}
      </p>
      <h2 className="mt-1 pr-10 text-xl leading-tight font-semibold">Saúl · {t.hero.eyebrow}</h2>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {t.metrics.map((metric) => (
          <li key={metric.label} className="rounded-lg bg-slate-100 p-2">
            <p className="text-lg font-semibold tabular-nums" style={{ color: zone.ink }}>
              {metric.value}
            </p>
            <p className="text-[11px] leading-tight text-slate-600">{metric.label}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-wrap gap-2">
        <li className="flex w-full flex-wrap gap-2">
          <EmailActions t={t} className={linkButton} secondaryClassName={linkButton} />
        </li>
        <li>
          <ExternalLink t={t} href={GITHUB_URL} label="GitHub" />
        </li>
        <li>
          <ExternalLink t={t} href={LINKEDIN_URL} label="LinkedIn" />
        </li>
      </ul>
      <Heading>{t.experience.title}</Heading>
      <ul className="mt-2 space-y-2">
        {t.experience.entries.map((entry) => (
          <li key={entry.role} className="text-sm leading-snug">
            <p className="font-medium">{entry.role}</p>
            <p className="text-slate-600">
              {entry.organization} · {entry.period}
            </p>
          </li>
        ))}
      </ul>
      <Heading>{t.education.title}</Heading>
      <ul className="mt-2 space-y-2">
        {t.education.entries.map((entry) => (
          <li key={entry.degree} className="text-sm leading-snug">
            <p className="font-medium">{entry.degree}</p>
            <p className="text-slate-600">
              {entry.institution} · {entry.period}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}

export function ZonePanel({ t }: { t: Content }) {
  const nearZone = useGameStore((s) => s.nearZone)
  const dismissed = useGameStore((s) => s.dismissed)
  const dismiss = useGameStore((s) => s.dismiss)
  const zone = ZONES.find((candidate) => candidate.id === nearZone && candidate.id !== dismissed)

  return (
    // The live region stays mounted so screen readers announce each new zone.
    <div aria-live="polite">
      {zone && (
        <aside
          key={zone.id}
          aria-label={t.workspace.zones[zone.id]}
          className="absolute inset-x-2 bottom-16 z-20 max-h-[42dvh] overflow-hidden rounded-2xl bg-white text-slate-900 shadow-2xl ring-1 ring-slate-900/10 motion-safe:animate-[panel-in_0.25s_ease-out] md:inset-x-auto md:top-20 md:right-4 md:bottom-auto md:flex md:max-h-[calc(100dvh-13rem)] md:w-96 md:flex-col"
        >
          <div aria-hidden="true" className="h-1.5" style={{ background: `linear-gradient(90deg, ${zone.color}, ${zone.alt})` }} />
          <button
            type="button"
            onClick={dismiss}
            aria-label={t.workspace.close}
            className={`absolute top-3 right-2 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-slate-600 hover:bg-slate-100 ${focusRing}`}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
          <div className="max-h-[calc(42dvh-0.375rem)] overflow-y-auto overscroll-contain p-5 touch-pan-y md:max-h-none md:min-h-0">
            {zone.projectIndex !== undefined ? (
              <ProjectDetails zone={zone} index={zone.projectIndex} t={t} />
            ) : zone.id === 'ai-lab' ? (
              <AiLabDetails zone={zone} t={t} />
            ) : (
              <PortalDetails zone={zone} t={t} />
            )}
          </div>
        </aside>
      )}
    </div>
  )
}
