import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import { PROFILE_ACCENT } from './theme'
import { CONTACT_POSITION } from './views'

/** Beacon above the contact panel: two counter-rotating rings around a glowing core. */
export function Totem({ reducedMotion }: { reducedMotion: boolean }) {
  const outer = useRef<Group>(null)
  const inner = useRef<Group>(null)

  useFrame((_, delta) => {
    if (reducedMotion) return
    if (outer.current) outer.current.rotation.y += delta * 0.7
    if (inner.current) inner.current.rotation.y -= delta * 1.1
  })

  return (
    <group position={[CONTACT_POSITION[0], CONTACT_POSITION[1] + 1.2, CONTACT_POSITION[2]]}>
      <mesh>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial color={PROFILE_ACCENT.main} emissive={PROFILE_ACCENT.main} emissiveIntensity={0.9} />
      </mesh>
      <group ref={outer} rotation-x={Math.PI / 2.6}>
        <mesh>
          <torusGeometry args={[0.34, 0.012, 12, 64]} />
          <meshStandardMaterial color={PROFILE_ACCENT.main} emissive={PROFILE_ACCENT.main} emissiveIntensity={0.5} />
        </mesh>
      </group>
      <group ref={inner} rotation-x={-Math.PI / 3}>
        <mesh>
          <torusGeometry args={[0.24, 0.01, 12, 64]} />
          <meshStandardMaterial color={PROFILE_ACCENT.alt} emissive={PROFILE_ACCENT.alt} emissiveIntensity={0.5} />
        </mesh>
      </group>
    </group>
  )
}
