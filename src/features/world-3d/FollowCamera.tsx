import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { MathUtils, Vector3, type PerspectiveCamera } from 'three'
import { player, useGameStore, view } from './gameStore'

const MIN_PITCH = 0.25
const MAX_PITCH = 1.1

/**
 * Damped third-person camera. Dragging orbits around the explorer, the wheel zooms, and the picture
 * shifts aside while a zone panel is open so the panel does not cover the station.
 */
export function FollowCamera({ reducedMotion }: { reducedMotion: boolean }) {
  const element = useThree((s) => s.gl.domElement)
  const focus = useRef(new Vector3(player.x, 1, player.z))
  const wanted = useRef(new Vector3())
  const shift = useRef({ x: 0, y: 0 })
  const yaw = useRef(view.yaw)

  useEffect(() => {
    let last: { x: number; y: number; id: number } | null = null
    const down = (event: PointerEvent) => {
      last = { x: event.clientX, y: event.clientY, id: event.pointerId }
    }
    const move = (event: PointerEvent) => {
      if (!last || event.pointerId !== last.id) return
      view.yaw -= (event.clientX - last.x) * 0.006
      view.pitch = MathUtils.clamp(view.pitch + (event.clientY - last.y) * 0.004, MIN_PITCH, MAX_PITCH)
      last = { x: event.clientX, y: event.clientY, id: event.pointerId }
    }
    const up = () => {
      last = null
    }
    const wheel = (event: WheelEvent) => {
      event.preventDefault()
      view.distance = MathUtils.clamp(view.distance + event.deltaY * 0.01, 8, 22)
    }
    element.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    element.addEventListener('wheel', wheel, { passive: false })
    return () => {
      element.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      element.removeEventListener('wheel', wheel)
    }
  }, [element])

  useFrame(({ camera, size }, delta) => {
    const ease = (rate: number) => (reducedMotion ? 1 : 1 - Math.exp(-rate * delta))
    // Turn towards the wanted angle the short way round.
    yaw.current += Math.atan2(Math.sin(view.yaw - yaw.current), Math.cos(view.yaw - yaw.current)) * ease(8)

    focus.current.lerp(wanted.current.set(player.x, 1.2, player.z), ease(5))
    // Narrow screens need more distance to show the same surroundings.
    const aspect = size.width / size.height
    const distance = view.distance * (aspect < 1 ? 1.35 : 1)
    const flat = Math.cos(view.pitch) * distance
    wanted.current.set(
      focus.current.x + Math.sin(yaw.current) * flat,
      focus.current.y + Math.sin(view.pitch) * distance,
      focus.current.z + Math.cos(yaw.current) * flat,
    )
    camera.position.lerp(wanted.current, ease(6))
    camera.lookAt(focus.current)

    const { nearZone, dismissed } = useGameStore.getState()
    const open = nearZone !== null && dismissed !== nearZone
    const wide = size.width >= 768
    shift.current.x = MathUtils.lerp(shift.current.x, open && wide ? 190 : 0, ease(5))
    shift.current.y = MathUtils.lerp(shift.current.y, open && !wide ? size.height * 0.2 : 0, ease(5))
    ;(camera as PerspectiveCamera).setViewOffset(
      size.width,
      size.height,
      shift.current.x,
      shift.current.y,
      size.width,
      size.height,
    )
  })

  return null
}
