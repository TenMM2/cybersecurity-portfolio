/** Workflow, experience and education. */
import { CheckCheck, FileText, GraduationCap, Users } from 'lucide-react'
import { useState } from 'react'
import { focusRing } from '../../components/styles'
import type { Content } from '../../i18n/content'
import { Reveal, Section, SpotlightCard } from './primitives'

const STEP_ICONS = [FileText, Users, CheckCheck]

export function Workflow({ t }: { t: Content }) {
  const [active, setActive] = useState(0)

  return (
    <Section id="workflow" index="02" title={t.workflow.title} intro={t.workflow.intro}>
      <Reveal>
        <div aria-hidden="true" className="mb-4 h-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-linear-to-r from-indigo-500 to-sky-400 transition-[width] duration-500"
            style={{ width: `${((active + 1) / t.workflow.steps.length) * 100}%` }}
          />
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {t.workflow.steps.map((step, index) => {
            const Icon = STEP_ICONS[index]
            const selected = index === active
            return (
              <li key={index}>
                <SpotlightCard className={`h-full transition-colors ${selected ? 'border-accent!' : ''}`}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(index)}
                    onPointerEnter={() => setActive(index)}
                    className={`flex size-full cursor-pointer flex-col rounded-2xl p-6 text-left ${focusRing}`}
                  >
                    <span className="flex items-center justify-between">
                      <Icon aria-hidden="true" className="size-6 text-accent" />
                      <span aria-hidden="true" className="font-mono text-sm text-muted">
                        0{index + 1}
                      </span>
                    </span>
                    <span className="mt-5 font-display text-xl font-semibold">{step.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-muted">{step.description}</span>
                    <span className={`mt-auto pt-5 font-mono text-xs ${selected ? 'text-accent' : 'text-muted'}`}>
                      → {t.showcase.stepOutputs[index]}
                    </span>
                  </button>
                </SpotlightCard>
              </li>
            )
          })}
        </ol>
      </Reveal>
    </Section>
  )
}

export function Experience({ t }: { t: Content }) {
  return (
    <Section id="experience" index="03" title={t.experience.title}>
      <ol className="relative space-y-4 border-l border-line pl-6 md:pl-10">
        {t.experience.entries.map((entry, index) => (
          <li key={index} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-8 -left-[calc(1.5rem+6px)] size-3 rounded-full border-2 border-accent bg-page md:-left-[calc(2.5rem+6px)]"
            />
            <Reveal>
              <SpotlightCard className="grid gap-4 p-6 md:grid-cols-[11rem_1fr]">
                <p className="font-mono text-sm text-muted tabular-nums">{entry.period}</p>
                <div>
                  <h3 className="font-display text-xl font-semibold">{entry.role}</h3>
                  <p className="mt-1 text-sm text-accent">{entry.organization}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-line-strong">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Education({ t }: { t: Content }) {
  return (
    <Section id="education" index="04" title={t.education.title}>
      <ol className="grid gap-4 md:grid-cols-2">
        {t.education.entries.map((entry, index) => (
          <li key={index}>
            <Reveal className="h-full">
              <SpotlightCard className="flex h-full flex-col p-6">
                <GraduationCap aria-hidden="true" className="size-6 text-accent" />
                <p className="mt-5 font-mono text-sm text-muted tabular-nums">{entry.period}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-balance">{entry.degree}</h3>
                <p className="mt-2 text-sm text-accent">{entry.institution}</p>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
