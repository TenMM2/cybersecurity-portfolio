import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/instrument-sans'
import '@fontsource-variable/jetbrains-mono'
import { Mail } from 'lucide-react'
import { primaryButton, secondaryButton } from '../../components/styles'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, type Content } from '../../i18n/content'
import type { Lang } from '../../store/usePortfolioStore'
import { Header } from './Header'
import { Hero } from './Hero'
import { Education, Experience, Workflow } from './Journey'
import { NewTabHint, Reveal, SpotlightCard } from './primitives'
import { Projects } from './Projects'

const year = new Date().getFullYear()
const container = 'mx-auto w-full max-w-6xl px-4 sm:px-6'

function Footer({ t }: { t: Content }) {
  return (
    <footer id="contact" className={`${container} scroll-mt-28 pt-8 pb-10 md:scroll-mt-20`}>
      <Reveal>
        <SpotlightCard className="p-8 text-center md:p-16">
          <h2 className="font-mono text-xs tracking-widest text-accent uppercase">{t.footer.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl">
            {t.showcase.footerLead}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${EMAIL}`} aria-label={`${t.footer.email}: ${EMAIL}`} className={primaryButton}>
              <Mail aria-hidden="true" className="size-4" />
              {t.footer.email}
            </a>
            {[
              ['GitHub', GITHUB_URL],
              ['LinkedIn', LINKEDIN_URL],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className={secondaryButton}>
                {label}
                <NewTabHint t={t} />
              </a>
            ))}
          </div>
        </SpotlightCard>
      </Reveal>
      <p className="mt-8 text-center text-sm text-muted">© {year} Saúl</p>
    </footer>
  )
}

export function Portfolio2D({ t, lang }: { t: Content; lang: Lang }) {
  return (
    <div id="top" className="portfolio relative isolate min-h-dvh">
      <div aria-hidden="true" className="ambient">
        <span />
        <span />
        <span />
      </div>
      <a href="#main" className={`sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 ${primaryButton}`}>
        {t.nav.skipToContent}
      </a>
      <Header t={t} />
      <main id="main" className={container}>
        <Hero t={t} lang={lang} />
        <Projects t={t} />
        <Workflow t={t} />
        <Experience t={t} />
        <Education t={t} />
      </main>
      <Footer t={t} />
    </div>
  )
}
