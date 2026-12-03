import { ArrowRight, Download, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { focusRing, primaryButton, secondaryButton } from '../../components/styles'
import { GITHUB_URL, type Content } from '../../i18n/content'
import { usePortfolioStore, type Lang } from '../../store/usePortfolioStore'
import { NewTabHint, SpotlightCard } from './primitives'

function Clock({ lang, label }: { lang: Lang; label: string }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <span className="font-mono text-xs text-muted tabular-nums">
      {label} · {now.toLocaleTimeString(lang === 'es' ? 'es-ES' : 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' })}
    </span>
  )
}

/** A small drawing of the island, so visitors know what the button opens. */
function IslandArt() {
  const stations = [
    [60, 82, '#f59e0b'],
    [108, 58, '#0ea5e9'],
    [196, 56, '#6366f1'],
    [246, 84, '#f43f5e'],
    [208, 112, '#22c55e'],
    [96, 114, '#8b5cf6'],
  ] as const

  return (
    <svg viewBox="0 0 304 190" aria-hidden="true" className="w-full">
      <path d="M22 88 L152 150 L282 88 L152 186 Z" fill="#6d5a72" />
      <path d="M22 84 L152 146 L282 84 L282 96 L152 160 L22 96 Z" fill="#c08a63" />
      <path d="M152 22 L282 84 L152 146 L22 84 Z" fill="#a7e8c3" />
      {stations.map(([x, y, color]) => (
        <g key={color}>
          <path d={`M152 86 L${x} ${y}`} stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <ellipse cx={x} cy={y} rx="15" ry="8" fill="#fff" stroke={color} strokeWidth="3" />
          <path d={`M${x} ${y - 24} l7 10 -7 10 -7 -10 Z`} fill={color} />
        </g>
      ))}
      <g className="island-bot">
        <ellipse cx="152" cy="94" rx="11" ry="4" fill="#0f172a" opacity="0.18" />
        <rect x="142" y="66" width="20" height="20" rx="8" fill="#fff" />
        <circle cx="152" cy="56" r="13" fill="#fff" />
        <rect x="143" y="51" width="18" height="9" rx="4.5" fill="#0f172a" />
        <circle cx="148" cy="55.500" r="2" fill="#67e8f9" />
        <circle cx="156" cy="55.500" r="2" fill="#67e8f9" />
        <circle cx="152" cy="39" r="2.500" fill="#f59e0b" />
      </g>
    </svg>
  )
}

function IslandTeaser({ t }: { t: Content }) {
  const setMode = usePortfolioStore((s) => s.setMode)

  return (
    <SpotlightCard className="overflow-hidden lg:col-span-4 lg:row-span-2">
      <button type="button" onClick={() => setMode('3d')} className={`group flex size-full cursor-pointer flex-col rounded-2xl text-left ${focusRing}`}>
        <span className="block bg-linear-to-b from-[#a5c8ff] via-[#dbe4ff] to-[#fdf2f8] px-3 pt-5 pb-2">
          <IslandArt />
        </span>
        <span className="flex flex-1 flex-col p-6">
          <span className="font-mono text-xs tracking-widest text-accent uppercase">{t.showcase.teaserKicker}</span>
          <span className="mt-2 font-display text-2xl font-semibold tracking-tight">{t.showcase.teaserTitle}</span>
          <span className="mt-2 text-sm leading-relaxed text-muted">{t.showcase.teaserText}</span>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-accent">
            <Play aria-hidden="true" className="size-4 fill-current" />
            {t.showcase.teaserCta}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </span>
      </button>
    </SpotlightCard>
  )
}

export function Hero({ t, lang }: { t: Content; lang: Lang }) {
  return (
    <section aria-label={t.hero.eyebrow} className="grid gap-4 pt-8 pb-8 md:pt-12 lg:grid-cols-12">
      <SpotlightCard className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-8 lg:row-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs font-medium">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {t.showcase.status}
          </p>
          <Clock lang={lang} label={t.showcase.localTime} />
        </div>

        <div className="mt-12">
          <p className="text-sm font-medium tracking-wide text-accent">{t.hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">{t.hero.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={primaryButton}>
              {t.hero.primaryCta}
            </a>
            <a href={`${import.meta.env.BASE_URL}cv-saul-lazaro.pdf`} download className={secondaryButton}>
              <Download aria-hidden="true" className="size-4" />
              {t.showcase.downloadCv}
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={secondaryButton}>
              {t.hero.secondaryCta}
              <NewTabHint t={t} />
            </a>
          </div>
        </div>
      </SpotlightCard>

      <IslandTeaser t={t} />

      <h2 className="sr-only">{t.metricsTitle}</h2>
      {t.metrics.map((metric, index) => (
        <SpotlightCard key={index} className="p-6 lg:col-span-4">
          <p className="font-mono text-4xl font-semibold tracking-tighter text-accent tabular-nums">{metric.value}</p>
          <p className="mt-2 text-sm font-semibold">{metric.label}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{metric.detail}</p>
        </SpotlightCard>
      ))}
    </section>
  )
}
