import { ArrowUpRight, Box, Lock, Mail, X } from 'lucide-react'
import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { LanguageToggle } from './components/LanguageToggle'
import { focusRing, primaryButton, secondaryButton, textLink } from './components/styles'
import { content, EMAIL, GITHUB_URL, LINKEDIN_URL, type Content } from './i18n/content'
import { usePortfolioStore } from './store/usePortfolioStore'

const WorkspaceScene = lazy(() => import('./features/world-3d/WorkspaceScene'))

const year = new Date().getFullYear()
const container = 'mx-auto w-full max-w-5xl px-4 sm:px-6'
const card = 'rounded-xl border border-zinc-800 bg-zinc-900/40'

function NewTabHint({ t }: { t: Content }) {
  return (
    <>
      <ArrowUpRight aria-hidden="true" className="size-4" />
      <span className="sr-only">{t.newTab}</span>
    </>
  )
}

function Header({ t }: { t: Content }) {
  const setMode = usePortfolioStore((s) => s.setMode)
  const links = [
    ['experience', t.nav.experience],
    ['projects', t.nav.projects],
    ['workflow', t.nav.workflow],
    ['contact', t.nav.contact],
  ]

  return (
    <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/85 backdrop-blur">
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-4`}>
        <a href="#top" className={`flex h-14 items-center rounded font-semibold tracking-tight ${focusRing}`}>
          Saúl
        </a>

        <nav aria-label={t.nav.label} className="order-last w-full overflow-x-auto md:order-none md:w-auto">
          <ul className="flex gap-5 py-2 md:gap-7">
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={`${textLink} py-1 whitespace-nowrap`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle label={t.nav.languageToggle} />
          <button type="button" onClick={() => setMode('3d')} className={`${secondaryButton} px-3`}>
            <Box aria-hidden="true" className="size-4 text-sky-400" />
            <span className="whitespace-nowrap">{t.nav.workspace}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-zinc-800 py-16 md:scroll-mt-16 md:py-20">
      <div className={container}>
        <h2 id={`${id}-title`} className="mb-8 text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

function Hero({ t }: { t: Content }) {
  return (
    <div className={`${container} py-20 md:py-28`}>
      <p className="mb-4 text-sm font-medium text-sky-400">{t.hero.eyebrow}</p>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">{t.hero.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-zinc-400">{t.hero.description}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className={primaryButton}>
          {t.hero.primaryCta}
        </a>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
          {t.hero.secondaryCta}
          <NewTabHint t={t} />
        </a>
      </div>

      <h2 className="sr-only">{t.metricsTitle}</h2>
      <dl className="mt-16 grid gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 sm:grid-cols-3">
        {t.metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col bg-zinc-950 p-6">
            <dt className="mt-2 text-sm font-medium">{metric.label}</dt>
            <dd className="order-first text-4xl font-semibold tracking-tight text-sky-400 tabular-nums">{metric.value}</dd>
            <dd className="mt-1 text-sm leading-relaxed text-zinc-400">{metric.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Experience({ t }: { t: Content }) {
  return (
    <Section id="experience" title={t.experience.title}>
      <ol className="space-y-4">
        {t.experience.entries.map((entry) => (
          <li key={entry.role} className={`${card} grid gap-4 p-6 md:grid-cols-[10rem_1fr]`}>
            <p className="text-sm text-zinc-400 tabular-nums">{entry.period}</p>
            <div>
              <h3 className="font-semibold">{entry.role}</h3>
              <p className="mt-1 text-sm text-sky-400">{entry.organization}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
                {entry.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Projects({ t }: { t: Content }) {
  return (
    <Section id="projects" title={t.projects.title}>
      <ul className="grid gap-4 md:grid-cols-2">
        {t.projects.items.map((project) => (
          <li key={project.title} className={`${card} flex flex-col p-6 transition-colors hover:border-zinc-700`}>
            <p className="text-xs font-medium tracking-wide text-zinc-400 uppercase">{project.category}</p>
            <h3 className="mt-2 text-lg font-semibold text-balance">{project.title}</h3>
            <p className="mt-2 text-sm font-medium text-sky-400">{project.impact}</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <li key={tag} className="rounded-md border border-zinc-800 px-2 py-1 text-xs text-zinc-300">
                  {tag}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-5">
              {project.link ? (
                <a href={project.link.href} target="_blank" rel="noreferrer" className={textLink}>
                  {project.link.href === GITHUB_URL ? t.projects.viewProfile : t.projects.viewRepository}
                  <NewTabHint t={t} />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 px-2 py-1 text-xs font-medium text-zinc-300">
                  <Lock aria-hidden="true" className="size-3.5" />
                  {t.projects.privateBadge}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Workflow({ t }: { t: Content }) {
  return (
    <Section id="workflow" title={t.workflow.title}>
      <p className="-mt-4 mb-8 max-w-2xl text-zinc-400">{t.workflow.intro}</p>
      <ol className="grid gap-4 md:grid-cols-3">
        {t.workflow.steps.map((step, index) => (
          <li key={step.title} className={`${card} p-6`}>
            <span aria-hidden="true" className="font-mono text-sm text-sky-400">
              0{index + 1}
            </span>
            <h3 className="mt-3 font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Footer({ t }: { t: Content }) {
  const profiles = [
    ['GitHub', GITHUB_URL],
    ['LinkedIn', LINKEDIN_URL],
  ]

  return (
    <footer id="contact" className="scroll-mt-28 border-t border-zinc-800 py-12 md:scroll-mt-16">
      <div className={`${container} flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between`}>
        <div>
          <h2 className="font-semibold">{t.footer.title}</h2>
          <p className="mt-1 text-sm text-zinc-500">© {year} Saúl</p>
        </div>
        <ul className="flex flex-wrap items-center gap-6">
          <li>
            <a href={`mailto:${EMAIL}`} aria-label={`${t.footer.email}: ${EMAIL}`} className={`${textLink} min-h-10`}>
              <Mail aria-hidden="true" className="size-4" />
              {t.footer.email}
            </a>
          </li>
          {profiles.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" className={`${textLink} min-h-10`}>
                {label}
                <NewTabHint t={t} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

function WorkspaceStatus({ t, title, detail }: { t: Content; title: string; detail?: string }) {
  const setMode = usePortfolioStore((s) => s.setMode)

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <Box aria-hidden="true" className="size-10 text-sky-400" />
      <h1 role="status" className="text-2xl font-semibold tracking-tight">
        {title}
      </h1>
      {detail && <p className="max-w-md text-zinc-400">{detail}</p>}
      <button type="button" autoFocus onClick={() => setMode('2d')} className={`${primaryButton} mt-4`}>
        <X aria-hidden="true" className="size-4" />
        {t.workspace.exit}
      </button>
    </main>
  )
}

export default function App() {
  const lang = usePortfolioStore((s) => s.lang)
  const mode = usePortfolioStore((s) => s.mode)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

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

  return (
    <div id="top">
      <a href="#main" className={`sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 ${primaryButton}`}>
        {t.nav.skipToContent}
      </a>
      <Header t={t} />
      <main id="main">
        <Hero t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Workflow t={t} />
      </main>
      <Footer t={t} />
    </div>
  )
}
