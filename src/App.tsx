import { ArrowUpRight, Box, GraduationCap, Lock, Mail, Moon, Sun, X } from 'lucide-react'
import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { LanguageToggle } from './components/LanguageToggle'
import { focusRing, primaryButton, secondaryButton, textLink } from './components/styles'
import { content, EMAIL, GITHUB_URL, LINKEDIN_URL, type Content } from './i18n/content'
import { usePortfolioStore } from './store/usePortfolioStore'

const WorkspaceScene = lazy(() => import('./features/world-3d/WorkspaceScene'))

const year = new Date().getFullYear()
const container = 'mx-auto w-full max-w-5xl px-4 sm:px-6'
const card = 'rounded-xl border border-line bg-card shadow-card'
const interactiveCard = `${card} transition duration-200 hover:border-accent/40 hover:bg-card-hover motion-safe:hover:-translate-y-0.5`

function NewTabHint({ t }: { t: Content }) {
  return (
    <>
      <ArrowUpRight aria-hidden="true" className="size-4" />
      <span className="sr-only">{t.newTab}</span>
    </>
  )
}

function ThemeToggle({ t }: { t: Content }) {
  const theme = usePortfolioStore((s) => s.theme)
  const toggleTheme = usePortfolioStore((s) => s.toggleTheme)
  const Icon = theme === 'dark' ? Sun : Moon

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
      className={`${secondaryButton} w-10 px-0!`}
    >
      <Icon aria-hidden="true" className="size-4 text-accent" />
    </button>
  )
}

function Header({ t }: { t: Content }) {
  const setMode = usePortfolioStore((s) => s.setMode)
  const links = [
    ['experience', t.nav.experience],
    ['education', t.nav.education],
    ['projects', t.nav.projects],
    ['workflow', t.nav.workflow],
    ['contact', t.nav.contact],
  ]

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-page/80 backdrop-blur">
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
          <ThemeToggle t={t} />
          <button
            type="button"
            onClick={() => setMode('3d')}
            aria-label={t.nav.workspace}
            className={`${secondaryButton} px-3`}
          >
            <Box aria-hidden="true" className="size-4 text-accent" />
            <span className="hidden whitespace-nowrap sm:inline">{t.nav.workspace}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line py-16 md:scroll-mt-16 md:py-24">
      <div className={container}>
        <h2 id={`${id}-title`} className="mb-10 flex items-center gap-3 text-2xl font-semibold tracking-tight">
          <span aria-hidden="true" className="h-6 w-1 rounded-full bg-accent" />
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

function Hero({ t }: { t: Content }) {
  return (
    <section aria-label={t.hero.eyebrow} className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <div className={`${container} py-20 md:py-32`}>
        <p className="mb-5 text-sm font-medium tracking-wide text-accent">{t.hero.eyebrow}</p>
        <h1 className="max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance md:text-6xl md:tracking-[-0.03em]">
          {t.hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{t.hero.description}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className={primaryButton}>
            {t.hero.primaryCta}
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
            {t.hero.secondaryCta}
            <NewTabHint t={t} />
          </a>
        </div>

        <h2 className="sr-only">{t.metricsTitle}</h2>
        <dl className="mt-16 grid gap-4 sm:grid-cols-3">
          {t.metrics.map((metric) => (
            <div key={metric.label} className={`${interactiveCard} flex flex-col p-6`}>
              <dt className="mt-2 text-sm font-medium">{metric.label}</dt>
              <dd className="order-first text-4xl font-semibold tracking-tight text-accent tabular-nums">{metric.value}</dd>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Experience({ t }: { t: Content }) {
  return (
    <Section id="experience" title={t.experience.title}>
      <ol className="space-y-4">
        {t.experience.entries.map((entry) => (
          <li key={entry.role} className={`${interactiveCard} grid gap-4 p-6 md:grid-cols-[10rem_1fr]`}>
            <p className="text-sm text-muted tabular-nums">{entry.period}</p>
            <div>
              <h3 className="font-semibold">{entry.role}</h3>
              <p className="mt-1 text-sm text-accent">{entry.organization}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-line-strong">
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

function Education({ t }: { t: Content }) {
  return (
    <Section id="education" title={t.education.title}>
      <ol className="grid gap-4 md:grid-cols-2">
        {t.education.entries.map((entry) => (
          <li key={entry.degree} className={`${interactiveCard} flex gap-4 p-6`}>
            <GraduationCap aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
            <div>
              <h3 className="font-semibold text-balance">{entry.degree}</h3>
              <p className="mt-1 text-sm text-accent">{entry.institution}</p>
              <p className="mt-3 text-sm text-muted tabular-nums">{entry.period}</p>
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
          <li key={project.title} className={`${interactiveCard} flex flex-col p-6`}>
            <p className="text-xs font-medium tracking-wide text-muted uppercase">{project.category}</p>
            <h3 className="mt-2 text-lg font-semibold text-balance">{project.title}</h3>
            <p className="mt-2 text-sm font-medium text-accent">{project.impact}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <li key={tag} className="rounded-md border border-line px-2 py-1 text-xs text-fg/80">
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
                <span className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-2 py-1 text-xs font-medium text-fg/80">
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
      <p className="-mt-4 mb-8 max-w-2xl text-muted">{t.workflow.intro}</p>
      <ol className="grid gap-4 md:grid-cols-3">
        {t.workflow.steps.map((step, index) => (
          <li key={step.title} className={`${interactiveCard} p-6`}>
            <span aria-hidden="true" className="font-mono text-sm text-accent">
              0{index + 1}
            </span>
            <h3 className="mt-3 font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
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
    <footer id="contact" className="scroll-mt-28 border-t border-line py-12 md:scroll-mt-16">
      <div className={`${container} flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between`}>
        <div>
          <h2 className="font-semibold">{t.footer.title}</h2>
          <p className="mt-1 text-sm text-muted">© {year} Saúl</p>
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
      <Box aria-hidden="true" className="size-10 text-accent" />
      <h1 role="status" className="text-2xl font-semibold tracking-tight">
        {title}
      </h1>
      {detail && <p className="max-w-md text-muted">{detail}</p>}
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

  return (
    <div id="top">
      <a href="#main" className={`sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 ${primaryButton}`}>
        {t.nav.skipToContent}
      </a>
      <Header t={t} />
      <main id="main">
        <Hero t={t} />
        <Experience t={t} />
        <Education t={t} />
        <Projects t={t} />
        <Workflow t={t} />
      </main>
      <Footer t={t} />
    </div>
  )
}
