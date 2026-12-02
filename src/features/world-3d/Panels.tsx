import { textLink } from '../../components/styles'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, type Content, type Project } from '../../i18n/content'

export function ProjectContent({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col p-5">
      <p className="text-[11px] font-medium tracking-widest text-zinc-400 uppercase">{project.category}</p>
      <h2 className="mt-1.5 text-xl leading-tight font-semibold">{project.title}</h2>
      <p className="mt-1.5 text-sm font-medium text-sky-400">{project.impact}</p>
      <p className="mt-2 text-[13px] leading-snug text-zinc-300">{project.description}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-3">
        {project.stack.map((tag) => (
          <li key={tag} className="rounded border border-white/10 px-1.5 py-0.5 text-[11px] text-zinc-300">
            {tag}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HeroContent({ t }: { t: Content }) {
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-6">
      <p className="text-lg font-semibold">
        Saúl <span className="font-normal text-sky-400">· {t.hero.eyebrow}</span>
      </p>
      <ul className="grid grid-cols-3 gap-4">
        {t.metrics.map((metric) => (
          <li key={metric.label} className="flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-sky-400 tabular-nums">{metric.value}</span>
            <span className="text-sm text-zinc-300">{metric.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function WorkflowContent({ t }: { t: Content }) {
  return (
    <div className="p-5">
      <h2 className="text-base font-semibold">{t.workflow.title}</h2>
      <ol className="mt-3 space-y-2">
        {t.workflow.steps.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span className="pt-0.5 font-mono text-xs text-sky-400">0{index + 1}</span>
            <div>
              <p className="text-sm font-medium">{step.title}</p>
              <p className="text-xs leading-snug text-zinc-400">{step.description}</p>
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
    <div className="p-6">
      <h2 className="text-2xl font-semibold">{t.footer.title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map(([label, href]) => {
          const external = href.startsWith('http')
          return (
            <li key={label}>
              <a
                href={href}
                {...(external && { target: '_blank', rel: 'noreferrer' })}
                className={`${textLink} pointer-events-auto !text-lg`}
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
