import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'
import type { Content } from '../../i18n/content'

/** Moves the card's spotlight to the pointer; the painting itself is CSS. */
function follow(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`)
  event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`)
}

export function SpotlightCard({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div onPointerMove={follow} className={`spotlight rounded-2xl border border-line bg-card shadow-card ${className}`}>
      {children}
    </div>
  )
}

/** Fades its content up the first time it scrolls into view. */
export function Reveal({ className = '', children }: { className?: string; children: ReactNode }) {
  const element = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = element.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also reveal what is already above the viewport, e.g. after jumping to an anchor.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
        node.dataset.visible = ''
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={element} className={`reveal ${className}`}>
      {children}
    </div>
  )
}

export function Section({
  id,
  index,
  title,
  intro,
  children,
}: {
  id: string
  index: string
  title: string
  intro?: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 py-16 md:scroll-mt-20 md:py-24">
      <Reveal className="mb-10 md:mb-14">
        <p aria-hidden="true" className="font-mono text-xs tracking-widest text-accent">
          {index}
        </p>
        <h2 id={`${id}-title`} className="mt-2 font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl text-lg text-pretty text-muted">{intro}</p>}
      </Reveal>
      {children}
    </section>
  )
}

export function NewTabHint({ t }: { t: Content }) {
  return (
    <>
      <ArrowUpRight aria-hidden="true" className="size-4" />
      <span className="sr-only">{t.newTab}</span>
    </>
  )
}
