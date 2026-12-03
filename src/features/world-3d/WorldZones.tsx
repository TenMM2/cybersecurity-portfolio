/** The six stations: platform, centrepiece, name plate and their reaction to the explorer. */
import { useCursor } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { memo, useMemo, useRef, useState } from 'react'
import { DoubleSide, MathUtils, type Group, type Mesh, type MeshBasicMaterial } from 'three'
import type { Content, ZoneId } from '../../i18n/content'
import { AiLab, Habits, Incidents, Portal, Procurement, Records } from './Centerpieces'
import { useGameStore } from './gameStore'
import { frameTime } from './smoothing'
import { StaticInstances } from './StaticInstances'
import { ZoneLabel } from './ZoneLabel'
import { arrivalPoint, ENTER_RADIUS, OBSTACLE_RADIUS, ZONES, type Zone } from './zones'

const CENTERPIECES: Record<ZoneId, typeof Incidents> = {
  incidents: Incidents,
  procurement: Procurement,
  records: Records,
  habits: Habits,
  'ai-lab': AiLab,
  portal: Portal,
}

/** Stations face the island centre, except the portal, which orients itself. */
const facing = (zone: Zone) => (zone.id === 'portal' ? 0 : Math.atan2(-zone.x, -zone.z))

function Station({ zone, label, reducedMotion }: { zone: Zone; label: string; reducedMotion: boolean }) {
  const active = useGameStore((s) => s.nearZone === zone.id)
  const seen = useGameStore((s) => s.discovered.includes(zone.id))
  const walkTo = useGameStore((s) => s.walkTo)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  const lift = useRef<Group>(null)
  const ring = useRef<Mesh>(null)
  const beam = useRef<Mesh>(null)
  const sparks = useRef<Group>(null)
  const energy = useRef(0)
  const Piece = CENTERPIECES[zone.id]
  const sparkItems = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        position: [Math.sin((i / 8) * Math.PI * 2) * 2.4, ((i / 8) % 1) * 3, Math.cos((i / 8) * Math.PI * 2) * 2.4] as const,
        color: i % 2 ? zone.color : zone.alt,
      })),
    [zone],
  )

  useFrame(({ clock }, delta) => {
    energy.current = reducedMotion ? Number(active) : MathUtils.damp(energy.current, Number(active), 5, frameTime(delta))
    const e = energy.current
    const time = reducedMotion ? 0 : clock.elapsedTime
    if (lift.current) lift.current.position.y = 0.35 + e * (0.45 + Math.sin(time * 2) * 0.08)
    if (ring.current) ring.current.scale.setScalar(1 + e * 0.35 + e * Math.sin(time * 3) * 0.02)
    if (beam.current) {
      beam.current.scale.y = 0.3 + e * 0.7
      ;(beam.current.material as MeshBasicMaterial).opacity = 0.04 + e * 0.07
    }
    // One instanced mesh: kept in the scene (so its buffers are ready) and collapsed when idle.
    if (sparks.current) {
      sparks.current.rotation.y = time * 0.8
      sparks.current.position.y = 0.4 + Math.sin(time * 2) * 0.3
      sparks.current.scale.setScalar(Math.max(0.0001, e))
    }
  })

  return (
    <group position={[zone.x, 0, zone.z]}>
      {/* platform */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[OBSTACLE_RADIUS - 0.25, OBSTACLE_RADIUS, 0.28, 8]} />
        <meshLambertMaterial color="#ffffff" flatShading />
      </mesh>
      <mesh position={[0, 0.29, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[1.45, 1.6, 8]} />
        <meshBasicMaterial color={zone.color} toneMapped={false} />
      </mesh>
      {/* proximity ring on the ground */}
      <mesh ref={ring} position={[0, 0.05, 0]} rotation-x={-Math.PI / 2} raycast={() => null}>
        <ringGeometry args={[ENTER_RADIUS * 0.62, ENTER_RADIUS * 0.66, 64]} />
        <meshBasicMaterial color={zone.color} transparent opacity={active ? 1 : seen ? 0.65 : 0.4} toneMapped={false} />
      </mesh>
      {/* beacon */}
      <mesh ref={beam} position={[0, 0, 0]} raycast={() => null}>
        <cylinderGeometry args={[1.6, 1.9, 9, 32, 1, true]} />
        <meshBasicMaterial
          color={zone.color}
          transparent
          opacity={0.05}
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <group ref={sparks} scale={0.0001}>
        <StaticInstances items={sparkItems}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshBasicMaterial toneMapped={false} />
        </StaticInstances>
      </group>

      <group ref={lift} rotation-y={facing(zone)}>
        <Piece zone={zone} active={active} reducedMotion={reducedMotion} />
      </group>
      <ZoneLabel text={label} seen={seen} color={zone.color} y={4.1} />

      {/* invisible hit box: clicking a station walks up to it */}
      <mesh
        position={[0, 1.6, 0]}
        onClick={(event) => {
          if (event.delta > 8) return
          event.stopPropagation()
          const point = arrivalPoint(zone)
          walkTo(point.x, point.z)
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <cylinderGeometry args={[OBSTACLE_RADIUS, OBSTACLE_RADIUS, 3.2, 12]} />
        {/* not drawn, but still receives pointer events */}
        <meshBasicMaterial visible={false} />
      </mesh>
    </group>
  )
}

export const WorldZones = memo(function WorldZones({ t, reducedMotion }: { t: Content; reducedMotion: boolean }) {
  return (
    <>
      {ZONES.map((zone) => (
        <Station key={zone.id} zone={zone} label={t.workspace.zones[zone.id]} reducedMotion={reducedMotion} />
      ))}
    </>
  )
})
