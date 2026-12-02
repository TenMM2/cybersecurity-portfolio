import { OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type ComponentRef } from 'react'
import { MathUtils, Vector3 } from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { FOV, views } from './views'

/** Flies the camera to the active preset, then hands control to the visitor. */
export function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const activeCamera = usePortfolioStore((s) => s.activeCamera)
  const aspect = useThree((s) => s.size.width / s.size.height)
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const flying = useRef(true)

  const goal = useMemo(() => {
    const view = views[activeCamera]
    const tan = Math.tan(MathUtils.degToRad(FOV / 2))
    const distance = Math.max(view.halfWidth / (tan * aspect), view.halfHeight / tan)
    const target = new Vector3(...view.target)
    const position = new Vector3(...view.direction).normalize().multiplyScalar(distance).add(target)
    return { target, position }
  }, [activeCamera, aspect])

  useEffect(() => {
    flying.current = true
  }, [goal])

  // Pressing the current preset again returns to it after the visitor has orbited away.
  useEffect(
    () =>
      usePortfolioStore.subscribe((state, previous) => {
        if (state.lang === previous.lang) flying.current = true
      }),
    [],
  )

  useFrame(({ camera }, delta) => {
    const orbit = controls.current
    if (!flying.current || !orbit) return

    // Frame-rate independent interpolation factor.
    const alpha = reducedMotion ? 1 : 1 - Math.exp(-4 * delta)
    camera.position.lerp(goal.position, alpha)
    orbit.target.lerp(goal.target, alpha)
    orbit.update()

    if (camera.position.distanceTo(goal.position) < 0.01 && orbit.target.distanceTo(goal.target) < 0.01) {
      flying.current = false
    }
  })

  return (
    <OrbitControls
      ref={controls}
      target={views.overview.target}
      onStart={() => {
        flying.current = false
      }}
      enablePan={false}
      minDistance={2.5}
      maxDistance={45}
      minPolarAngle={1.05}
      maxPolarAngle={1.62}
      minAzimuthAngle={-0.7}
      maxAzimuthAngle={0.7}
    />
  )
}
