import { useEffect, useRef, type RefObject } from 'react'
import type { Keys } from './movement'

const BINDINGS: Record<string, keyof Keys> = {
  KeyW: 'up',
  KeyS: 'down',
  KeyA: 'left',
  KeyD: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
}

/** Tracks held movement keys. Uses physical key positions, so WASD works on any layout. */
export function useMovementKeys(): RefObject<Keys> {
  const keys = useRef<Keys>({ up: false, down: false, left: false, right: false })

  useEffect(() => {
    const set = (event: KeyboardEvent, held: boolean) => {
      const key = BINDINGS[event.code]
      if (!key || (held && (event.ctrlKey || event.metaKey || event.altKey))) return
      event.preventDefault()
      keys.current[key] = held
    }
    const down = (event: KeyboardEvent) => set(event, true)
    const up = (event: KeyboardEvent) => set(event, false)
    const release = () => {
      keys.current = { up: false, down: false, left: false, right: false }
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', release)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', release)
    }
  }, [])

  return keys
}
