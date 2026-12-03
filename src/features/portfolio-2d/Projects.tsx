import { Lock } from 'lucide-react'
import { textLink } from '../../components/styles'
import { GITHUB_URL, type Content, type PreviewName } from '../../i18n/content'
import { ParallaxShot } from './ParallaxShot'
import { NewTabHint, Reveal, Section, SpotlightCard } from './primitives'

/** Short labels shown in the frame's title bar. */
const FRAME_LABEL: Record<PreviewName, string> = {
  incidents: 'incidencias-app',
  procurement: 'procurement · mock-up',
  records: 'records · mock-up',
  habits: 'habit-workspace',
}

export function Projects({ t }: { t: Content }) {
  return (
    <Section id="projects" index="01" title={t.projects.title}>
      <ul className="space-y-6">
        {t.projects.items.map((project, index) => (
          <li key={project.preview}>
            <Reveal>
              <SpotlightCard className="grid items-center gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:gap-10">
                {/* Previews alternate sides on wide screens. */}
                <div className={`min-w-0 lg:col-span-7 ${index % 2 ? 'lg:order-last' : ''}`}>
                  <ParallaxShot name={project.preview} alt={project.previewAlt} url={FRAME_LABEL[project.preview]} />
                  <p className="mt-2 font-mono text-[11px] text-muted">
                    {project.mockup ? t.showcase.mockup : t.showcase.screenshot}
                  </p>
                </div>
                <div className="min-w-0 lg:col-span-5">
                  <p className="font-mono text-xs tracking-widest text-muted uppercase">
                    0{index + 1} · {project.category}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-balance md:text-3xl">{project.title}</h3>
                  <p className="mt-4 border-l-2 border-accent pl-3 font-mono text-base font-semibold text-accent">{project.impact}</p>
                  <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tag) => (
                      <li key={tag} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-fg/80">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    {project.link ? (
                      <a href={project.link.href} target="_blank" rel="noreferrer" className={`${textLink} min-h-10 font-semibold`}>
                        {project.link.href === GITHUB_URL ? t.projects.viewProfile : t.projects.viewRepository}
                        <NewTabHint t={t} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-2.5 py-1.5 text-xs font-medium text-fg/80">
                        <Lock aria-hidden="true" className="size-3.5" />
                        {t.projects.privateBadge}
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
