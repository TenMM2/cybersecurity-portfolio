import { useEffect, useRef } from 'react'
import type { PreviewName } from '../../i18n/content'
import { scrollShift } from './parallax'

/**
 * A framed project preview: the image drifts inside its window with the scroll, and the frame tilts
 * towards the mouse under a moving sheen. It is a plain image moved by CSS transforms, and stays
 * still when motion is reduced.
 */
export function ParallaxShot({ name, alt, url }: { name: PreviewName; alt: string; url: string }) {
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = frame.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let request = 0
    const update = () => {
      request = 0
      const box = element.getBoundingClientRect()
      element.style.setProperty('--shift', `${scrollShift(box.top, box.height, window.innerHeight)}%`)
    }
    const schedule = () => (request ||= requestAnimationFrame(update))
    const tilt = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const box = element.getBoundingClientRect()
      element.style.setProperty('--tilt-x', String((event.clientX - box.left) / box.width - 0.5))
      element.style.setProperty('--tilt-y', String((event.clientY - box.top) / box.height - 0.5))
    }
    const rest = () => {
      element.style.removeProperty('--tilt-x')
      element.style.removeProperty('--tilt-y')
    }

    // Only frames on screen listen to the scroll.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', schedule, { passive: true })
        schedule()
      } else window.removeEventListener('scroll', schedule)
    })
    observer.observe(element)
    element.addEventListener('pointermove', tilt)
    element.addEventListener('pointerleave', rest)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(request)
      window.removeEventListener('scroll', schedule)
      element.removeEventListener('pointermove', tilt)
      element.removeEventListener('pointerleave', rest)
    }
  }, [])

  return (
    <div ref={frame} className="parallax">
      <figure className="relative overflow-hidden rounded-xl border border-line bg-card shadow-card">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          {['#f87171', '#fbbf24', '#34d399'].map((color) => (
            <span key={color} aria-hidden="true" className="size-2.5 rounded-full" style={{ backgroundColor: color }} />
          ))}
          <span className="ml-2 truncate font-mono text-[11px] text-muted">{url}</span>
        </div>
        <div className="relative aspect-16/10 overflow-hidden">
          <img
            src={`${import.meta.env.BASE_URL}projects/${name}.webp`}
            alt={alt}
            width={1600}
            height={1000}
            decoding="async"
            className="block size-full object-cover"
          />
        </div>
        <span aria-hidden="true" className="sheen" />
      </figure>
    </div>
  )
}
