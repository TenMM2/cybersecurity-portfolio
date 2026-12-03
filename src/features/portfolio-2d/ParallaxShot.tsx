import { createElement, useEffect, useRef, useState } from 'react'
import type { PreviewName } from '../../i18n/content'

/** Registers `<img-auto-parallax>` once, and only when a preview is about to be seen. */
let registration: Promise<unknown> | null = null
const register = () => (registration ??= import('img-auto-parallax/define'))

const REDUCED = '(prefers-reduced-motion: reduce)'

/**
 * A framed project preview with depth parallax. A plain image holds the space from the start, so
 * nothing shifts, and stays as the only layer when motion is reduced. Depth maps are precompiled,
 * so no depth model is ever downloaded.
 */
export function ParallaxShot({ name, alt, url }: { name: PreviewName; alt: string; url: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const [enhanced, setEnhanced] = useState(false)
  const src = `${import.meta.env.BASE_URL}projects/${name}.webp`

  useEffect(() => {
    const element = frame.current
    if (!element || window.matchMedia(REDUCED).matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        // If the component cannot load, the plain image simply stays.
        register().then(() => setEnhanced(true), () => {})
      },
      { rootMargin: '300px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-card shadow-card">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        {['#f87171', '#fbbf24', '#34d399'].map((color) => (
          <span key={color} aria-hidden="true" className="size-2.5 rounded-full" style={{ backgroundColor: color }} />
        ))}
        <span className="ml-2 truncate font-mono text-[11px] text-muted">{url}</span>
      </div>
      <div ref={frame} className="relative aspect-16/10 overflow-hidden">
        <img src={src} alt={alt} width={1600} height={1000} loading="lazy" decoding="async" className="size-full object-cover" />
        {enhanced &&
          createElement('img-auto-parallax', {
            // Decorative twin of the image underneath, which carries the description.
            'aria-hidden': true,
            src,
            'src-depth': `${import.meta.env.BASE_URL}projects/${name}.depth.png`,
            alt: '',
            trigger: 'scroll hover',
            strength: '0.025',
            'focus-depth': '0.45',
            smoothing: '120',
            // Slightly enlarged so displaced edges never show.
            style: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', scale: '1.03' },
          })}
      </div>
    </figure>
  )
}
