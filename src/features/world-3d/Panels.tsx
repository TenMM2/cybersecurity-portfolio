import { focusRing } from '../../components/styles'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, type Content, type Project } from '../../i18n/content'
import { AI_ACCENT, AI_ACCENT_ALT, PROFILE_ACCENT, TEAL_INK, type Accent } from './theme'

export function ProjectContent({ project, accent }: { project: Project; accent: Accent }) {
  return (
    <div className="flex h-full flex-col p-5 pt-6">
      <p
        className="w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase"
        style={{ backgroundColor: `${accent.main}1f`, color: accent.ink }}
      >
        {project.category}
      </p>
      <h2 className="mt-2 text-xl leading-tight font-semibold text-slate-900">{project.title}</h2>
      <p className="mt-1.5 text-sm font-medium" style={{ color: accent.ink }}>
        {project.impact}
      </p>
      <p className="mt-2 text-[13px] leading-snug text-slate-600">{project.description}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-3">
        {project.stack.map((tag) => (
          <li key={tag} className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-700">
            {tag}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HeroContent({ t }: { t: Content }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-6 pt-1">
      <p className="text-lg font-semibold text-slate-900">
        Saúl <span className="font-normal" style={{ color: TEAL_INK }}>· {t.hero.eyebrow}</span>
      </p>
      <ul className="grid grid-cols-3 gap-4">
        {t.metrics.map((metric, index) => (
          <li key={metric.label} className="flex items-baseline gap-2">
            <span
              className="text-3xl font-semibold tabular-nums"
              style={{ color: index % 2 === 0 ? PROFILE_ACCENT.ink : TEAL_INK }}
            >
              {metric.value}
            </span>
            <span className="text-sm text-slate-600">{metric.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function WorkflowContent({ t }: { t: Content }) {
  return (
    <div className="p-5 pt-6">
      <h2 className="text-base font-semibold text-slate-900">{t.workflow.title}</h2>
      <ol className="mt-3 space-y-2">
        {t.workflow.steps.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span
              className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold"
              style={{
                backgroundColor: `${(index % 2 === 0 ? AI_ACCENT : AI_ACCENT_ALT).main}1f`,
                color: (index % 2 === 0 ? AI_ACCENT : AI_ACCENT_ALT).ink,
              }}
            >
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-medium text-slate-900">{step.title}</p>
              <p className="text-xs leading-snug text-slate-600">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function ContactContent({ t }: { t: Content }) {
  const links = [
    [t.footer.email, `mailto:${EMAIL}`],
    ['GitHub', GITHUB_URL],
    ['LinkedIn', LINKEDIN_URL],
  ]

  return (
    <div className="p-5 pt-6">
      <h2 className="text-xl font-semibold text-slate-900">{t.footer.title}</h2>
      <ul className="mt-3 grid grid-cols-3 gap-3">
        {t.metrics.map((metric, index) => (
          <li key={metric.label}>
            <p className="text-2xl font-semibold tabular-nums" style={{ color: index === 1 ? TEAL_INK : PROFILE_ACCENT.ink }}>
              {metric.value}
            </p>
            <p className="text-[11px] leading-tight text-slate-600">{metric.label}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-wrap gap-2">
        {links.map(([label, href]) => {
          const external = href.startsWith('http')
          return (
            <li key={label}>
              <a
                href={href}
                {...(external && { target: '_blank', rel: 'noreferrer' })}
                className={`pointer-events-auto inline-flex min-h-9 items-center rounded-full bg-slate-900 px-4 text-sm font-medium text-white transition-colors hover:bg-slate-700 ${focusRing}`}
              >
                {label}
                {external && <span className="sr-only">{t.newTab}</span>}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
