import { OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, type ComponentRef } from 'react'
import type { Vector3 } from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { getCameraGoal, START_TARGET } from './views'

interface Goal {
  position: Vector3
  target: Vector3
}

/**
 * Flies the camera to a preset only when one is requested, and lets go as soon as it arrives or the
 * visitor grabs the scene, so orbit, pan-free dragging and zoom are never fought over.
 */
export function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const cameraRequest = usePortfolioStore((s) => s.cameraRequest)
  const get = useThree((s) => s.get)
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const goal = useRef<Goal | null>(null)

  useEffect(() => {
    const { activeCamera, focusedProject } = usePortfolioStore.getState()
    const { size } = get()
    goal.current = getCameraGoal(activeCamera, focusedProject, size.width / size.height)
  }, [cameraRequest, get])

  useFrame(({ camera }, delta) => {
    const orbit = controls.current
    const flight = goal.current
    if (!orbit || !flight) return

    // Frame-rate independent smoothing.
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-4 * delta)
    camera.position.lerp(flight.position, alpha)
    orbit.target.lerp(flight.target, alpha)
    orbit.update()

    if (camera.position.distanceTo(flight.position) < 0.004 && orbit.target.distanceTo(flight.target) < 0.004) {
      // Land exactly on the preset (the remaining gap is a couple of pixels) and hand control back.
      camera.position.copy(flight.position)
      orbit.target.copy(flight.target)
      orbit.update()
      goal.current = null
    }
  })

  return (
    <OrbitControls
      ref={controls}
      target={START_TARGET}
      onStart={() => {
        goal.current = null
      }}
      enablePan={false}
      minDistance={2.5}
      maxDistance={45}
      minPolarAngle={0.6}
      maxPolarAngle={1.65}
      minAzimuthAngle={-1.1}
      maxAzimuthAngle={1.1}
    />
  )
}
