import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { MathUtils, type Mesh } from 'three'

type Vec3 = [number, number, number]

/** A small light that travels along a straight beam, looping, to suggest data flowing. */
export function Pulse({
  from,
  to,
  color,
  speed = 0.25,
  offset = 0,
  size = 0.06,
  paused = false,
}: {
  from: Vec3
  to: Vec3
  color: string
  speed?: number
  offset?: number
  size?: number
  paused?: boolean
}) {
  const mesh = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const progress = paused ? 0.5 : (clock.elapsedTime * speed + offset) % 1
    mesh.current.position.set(
      MathUtils.lerp(from[0], to[0], progress),
      MathUtils.lerp(from[1], to[1], progress),
      MathUtils.lerp(from[2], to[2], progress),
    )
  })

  return (
    <mesh ref={mesh} position={from}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}
