import { Line } from '@react-three/drei'
import { useMemo } from 'react'
import { Color, MathUtils } from 'three'
import { Pulse } from './Pulse'
import { AI_ACCENT, PROFILE_ACCENT, PROJECTS_ACCENT, type Accent } from './theme'
import { CLUSTER_POSITION, CONTACT_POSITION } from './views'

type Vec3 = [number, number, number]

const Y = 0.03
const HUB: Vec3 = [0, Y, -1.6]
const CONTACT_FOOT: Vec3 = [CONTACT_POSITION[0] + 0.9, Y, CONTACT_POSITION[2]]
const AI_FOOT: Vec3 = [CLUSTER_POSITION[0] - 0.9, Y, CLUSTER_POSITION[2]]
const PROJECTS_FOOT: Vec3 = [0, Y, -4.2]
const ARC_RADIUS = 4.4

/** Glowing path on the floor: a wide soft line under a crisp gradient one. */
function Path({ points, accent }: { points: Vec3[]; accent: Accent }) {
  const colors = useMemo(() => [new Color(accent.main), new Color(accent.alt)], [accent])
  return (
    <>
      <Line points={points} color={accent.main} lineWidth={9} transparent opacity={0.16} />
      <Line points={points} vertexColors={points.length === 2 ? colors : undefined} color={accent.main} lineWidth={2.5} />
    </>
  )
}

/** A flat disc and ring that mark where a module stands. */
function Base({ position, radius, accent }: { position: Vec3; radius: number; accent: Accent }) {
  return (
    <group position={[position[0], 0.02, position[2]]} rotation-x={-Math.PI / 2}>
      <mesh>
        <circleGeometry args={[radius, 64]} />
        <meshBasicMaterial color={accent.main} transparent opacity={0.12} />
      </mesh>
      <mesh>
        <ringGeometry args={[radius * 0.94, radius, 64]} />
        <meshBasicMaterial color={accent.main} />
      </mesh>
    </group>
  )
}

export function Pathways({ reducedMotion }: { reducedMotion: boolean }) {
  const arc = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i): Vec3 => {
        const angle = MathUtils.degToRad(-46 + (92 * i) / 24)
        return [ARC_RADIUS * Math.sin(angle), Y, -ARC_RADIUS * Math.cos(angle)]
      }),
    [],
  )

  return (
    <group>
      <Path points={[HUB, CONTACT_FOOT]} accent={PROFILE_ACCENT} />
      <Path points={[HUB, AI_FOOT]} accent={AI_ACCENT} />
      <Path points={[HUB, PROJECTS_FOOT]} accent={PROJECTS_ACCENT} />
      <Path points={arc} accent={PROJECTS_ACCENT} />

      <Pulse from={HUB} to={CONTACT_FOOT} color={PROFILE_ACCENT.main} paused={reducedMotion} />
      <Pulse from={HUB} to={AI_FOOT} color={AI_ACCENT.main} offset={0.3} paused={reducedMotion} />
      <Pulse from={HUB} to={PROJECTS_FOOT} color={PROJECTS_ACCENT.main} offset={0.6} paused={reducedMotion} />

      <Base position={HUB} radius={0.55} accent={PROJECTS_ACCENT} />
      <Base position={HUB} radius={0.25} accent={AI_ACCENT} />
      <Base position={[CONTACT_POSITION[0], 0, CONTACT_POSITION[2]]} radius={1.1} accent={PROFILE_ACCENT} />
      <Base position={[CLUSTER_POSITION[0], 0, CLUSTER_POSITION[2]]} radius={1.3} accent={AI_ACCENT} />
    </group>
  )
}
