import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

/**
 * The sun never moves, so the shadow map is drawn during the first frames and then reused, instead
 * of redrawing every caster on every frame. The explorer carries its own soft shadow.
 */
export function StaticShadows() {
  const frames = useRef(0)
  useFrame(({ gl }) => {
    if (frames.current > 3) return
    frames.current += 1
    gl.shadowMap.autoUpdate = false
    gl.shadowMap.needsUpdate = true
  })
  return null
}
