import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { MathUtils, Vector3, type PerspectiveCamera } from 'three'
import { player, useGameStore, view } from './gameStore'
import { approach, frameTime, smooth2 } from './smoothing'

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
  const shiftX = useRef({ lead: 0, value: 0 })
  const shiftY = useRef({ lead: 0, value: 0 })
  const followX = useRef({ lead: player.x, value: player.x })
  const followZ = useRef({ lead: player.z, value: player.z })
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
    const dt = frameTime(delta)
    // Following is smoothed even with reduced motion: snapping is what causes discomfort.
    const turn = reducedMotion ? 1 : approach(8, dt)
    // Turn towards the wanted angle the short way round.
    yaw.current += Math.atan2(Math.sin(view.yaw - yaw.current), Math.cos(view.yaw - yaw.current)) * turn

    // Chained damping, so a teleport eases out of the old spot instead of lurching.
    focus.current.set(smooth2(followX.current, player.x, 9, dt), 1.2, smooth2(followZ.current, player.z, 9, dt))
    // Narrow screens need more distance to show the same surroundings.
    const aspect = size.width / size.height
    const distance = view.distance * (aspect < 1 ? 1.35 : 1)
    const flat = Math.cos(view.pitch) * distance
    wanted.current.set(
      focus.current.x + Math.sin(yaw.current) * flat,
      focus.current.y + Math.sin(view.pitch) * distance,
      focus.current.z + Math.cos(yaw.current) * flat,
    )
    camera.position.lerp(wanted.current, approach(8, dt))
    camera.lookAt(focus.current)

    const { nearZone, dismissed } = useGameStore.getState()
    const open = nearZone !== null && dismissed !== nearZone
    const wide = size.width >= 768
    // Make room for the panel slowly: this slides the whole picture.
    const x = smooth2(shiftX.current, open && wide ? 150 : 0, 3.5, dt)
    const y = smooth2(shiftY.current, open && !wide ? size.height * 0.16 : 0, 3.5, dt)
    ;(camera as PerspectiveCamera).setViewOffset(size.width, size.height, x, y, size.width, size.height)
  })

  return null
}
