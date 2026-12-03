/** The floating island: terrain, paths, scenery, sky objects and light. */
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { memo, useRef } from 'react'
import type { Group, Mesh } from 'three'
import { useGameStore } from './gameStore'
import { Pulse } from './Pulse'
import { frameTime } from './smoothing'
import { StaticInstances, type Placement } from './StaticInstances'
import { ISLAND_RADIUS, ZONES, type Zone } from './zones'

const EDGE = ISLAND_RADIUS + 1.5

/** Deterministic pseudo-random numbers, so the scenery is the same on every visit. */
function seeded(seed: number) {
  const value = Math.sin(seed * 91.7) * 43758.5453
  return value - Math.floor(value)
}

// Trees and rocks keep clear of the stations and of the paths leading to them.
const SPOTS = Array.from({ length: 220 }, (_, i) => {
  const angle = seeded(i + 1) * Math.PI * 2
  const radius = 5 + seeded(i + 300) * (EDGE - 5.8)
  return { x: Math.sin(angle) * radius, z: Math.cos(angle) * radius, size: 0.7 + seeded(i + 600) * 0.6 }
}).filter(({ x, z }) =>
  ZONES.every((zone) => {
    const length = Math.hypot(zone.x, zone.z)
    const along = Math.max(0, Math.min(1, (x * zone.x + z * zone.z) / (length * length)))
    return Math.hypot(x - zone.x, z - zone.z) > 5.6 && Math.hypot(x - zone.x * along, z - zone.z * along) > 1.8
  }),
)
const TREES = SPOTS.slice(0, 46)
const PEBBLES = SPOTS.slice(46, 80)

const CRYSTALS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2 + 0.26
  const radius = EDGE + 1.5 + seeded(i + 40) * 3
  return {
    position: [Math.sin(angle) * radius, 0.5 + seeded(i + 80) * 4, Math.cos(angle) * radius] as const,
    size: 0.4 + seeded(i + 120) * 0.5,
    color: ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24', '#fb7185'][i % 5],
  }
})

const CLOUDS: [number, number, number][] = [
  [-30, 4, -22],
  [28, 8, -30],
  [34, -4, 10],
  [-34, -2, 18],
  [6, 10, -42],
  [-8, -8, 36],
]

const TREE_COLORS = ['#34d399', '#10b981', '#2dd4bf', '#f9a8d4']
const TRUNKS: Placement[] = TREES.map((t) => ({ position: [t.x, 0.35 * t.size, t.z], scale: t.size }))
const CROWNS: Placement[] = TREES.flatMap((t, i) => [
  { position: [t.x, 1.05 * t.size, t.z], scale: t.size, color: TREE_COLORS[i % 4] },
  { position: [t.x, 1.6 * t.size, t.z], scale: t.size * 0.7, color: TREE_COLORS[i % 4] },
])
const ROCKS: Placement[] = PEBBLES.map((r, i) => ({ position: [r.x, 0.12, r.z], scale: r.size * 0.8, rotation: [i, i * 2, 0] }))

// Lamp pillars around the central plaza.
const LAMPS = ZONES.map((zone) => {
  const angle = Math.atan2(zone.x, zone.z) + Math.PI / 6
  return { x: Math.sin(angle) * 4, z: Math.cos(angle) * 4, color: zone.color }
})
const POLES: Placement[] = LAMPS.map((l) => ({ position: [l.x, 0.7, l.z] }))
const GEMS: Placement[] = LAMPS.map((l) => ({ position: [l.x, 1.58, l.z], color: l.color }))

// Paths: unit planes laid flat, turned towards each station and stretched to its length.
const strip = (zone: Zone, offset: number, width: number, y: number, color?: string): Placement => {
  const length = Math.hypot(zone.x, zone.z) - 3
  const angle = Math.atan2(zone.x, zone.z)
  const along = 1 + length / 2
  return {
    position: [Math.sin(angle) * along + Math.cos(angle) * offset, y, Math.cos(angle) * along - Math.sin(angle) * offset],
    rotation: [-Math.PI / 2, angle, 0],
    order: 'YXZ',
    scale: [width, length, 1],
    color,
  }
}
const ROADS = ZONES.map((zone) => strip(zone, 0, 1.7, 0.02))
const EDGES = ZONES.flatMap((zone) => [-0.78, 0.78].map((x) => strip(zone, x, 0.12, 0.03, zone.color)))

const PUFFS: Placement[] = CLOUDS.flatMap(([x, y, z]) =>
  [-1.8, 0, 1.8].map((dx, j) => {
    const size = j === 1 ? 2 : 1.4
    return { position: [x + dx, y + (j === 1 ? 0.5 : 0), z], scale: [size, size * 0.65, size] }
  }),
)

function Terrain() {
  const walkTo = useGameStore((s) => s.walkTo)

  const click = (event: ThreeEvent<MouseEvent>) => {
    // `delta` is how far the pointer travelled: a drag turns the camera and must not walk.
    if (event.delta > 8) return
    event.stopPropagation()
    walkTo(event.point.x, event.point.z)
  }

  return (
    <group>
      {/* grass top: this is the surface that receives clicks */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow onClick={click}>
        <circleGeometry args={[EDGE, 48]} />
        <meshLambertMaterial color="#a7e8c3" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, 0]} receiveShadow raycast={() => null}>
        <ringGeometry args={[EDGE - 1, EDGE, 48]} />
        <meshLambertMaterial color="#fde7b0" />
      </mesh>
      {/* layered cliff below */}
      <mesh position={[0, -0.61, 0]}>
        <cylinderGeometry args={[EDGE, EDGE - 0.8, 1.2, 48, 1, true]} />
        <meshLambertMaterial color="#d9a273" flatShading />
      </mesh>
      <mesh position={[0, -2.5, 0]}>
        <cylinderGeometry args={[EDGE - 0.8, EDGE * 0.7, 2.6, 18, 1, true]} />
        <meshLambertMaterial color="#a8765a" flatShading />
      </mesh>
      <mesh position={[0, -8.3, 0]} rotation-x={Math.PI}>
        <coneGeometry args={[EDGE * 0.7, 9, 14, 3, true]} />
        <meshLambertMaterial color="#6d5a72" flatShading />
      </mesh>
    </group>
  )
}

function ZonePulse({ zone, reducedMotion }: { zone: Zone; reducedMotion: boolean }) {
  const angle = Math.atan2(zone.x, zone.z)
  const end = Math.hypot(zone.x, zone.z) - 2.8
  return (
    <Pulse
      from={[0, 0.12, 0]}
      to={[Math.sin(angle) * end, 0.12, Math.cos(angle) * end]}
      color={zone.color}
      size={0.12}
      offset={Math.abs(angle) / 7}
      paused={reducedMotion}
    />
  )
}

function Scenery() {
  return (
    <group>
      <StaticInstances items={ROADS} receiveShadow>
        <planeGeometry />
        <meshLambertMaterial color="#f8fafc" />
      </StaticInstances>
      <StaticInstances items={EDGES}>
        <planeGeometry />
        <meshBasicMaterial toneMapped={false} />
      </StaticInstances>
      <StaticInstances items={TRUNKS} castShadow>
        <cylinderGeometry args={[0.09, 0.13, 0.7, 6]} />
        <meshLambertMaterial color="#8b5e3c" flatShading />
      </StaticInstances>
      <StaticInstances items={CROWNS} castShadow>
        <coneGeometry args={[0.62, 1.1, 7]} />
        <meshLambertMaterial flatShading />
      </StaticInstances>
      <StaticInstances items={ROCKS} castShadow>
        <dodecahedronGeometry args={[0.28, 0]} />
        <meshLambertMaterial color="#cbd5e1" flatShading />
      </StaticInstances>
      <StaticInstances items={POLES} castShadow>
        <cylinderGeometry args={[0.12, 0.2, 1.4, 8]} />
        <meshLambertMaterial color="#e2e8f0" flatShading />
      </StaticInstances>
      <StaticInstances items={GEMS}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshBasicMaterial toneMapped={false} />
      </StaticInstances>
    </group>
  )
}

function Sky({ reducedMotion }: { reducedMotion: boolean }) {
  const crystals = useRef<Group>(null)
  const clouds = useRef<Group>(null)

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return
    const dt = frameTime(delta)
    const items = crystals.current?.children
    for (let i = 0; items && i < items.length; i++) {
      items[i].position.y = CRYSTALS[i].position[1] + Math.sin(clock.elapsedTime * 0.8 + i) * 0.35
      items[i].rotation.y += dt * 0.5
    }
    if (clouds.current) clouds.current.rotation.y += dt * 0.008
  })

  return (
    <>
      <group ref={crystals}>
        {CRYSTALS.map((crystal, i) => (
          <mesh key={i} position={[...crystal.position]} scale={[crystal.size, crystal.size * 1.8, crystal.size]}>
            <octahedronGeometry args={[1, 0]} />
            <meshLambertMaterial color={crystal.color} emissive={crystal.color} emissiveIntensity={0.35} flatShading />
          </mesh>
        ))}
      </group>
      <group ref={clouds}>
        <StaticInstances items={PUFFS}>
          <icosahedronGeometry args={[1, 1]} />
          <meshLambertMaterial color="#ffffff" emissive="#e0e7ff" emissiveIntensity={0.5} flatShading />
        </StaticInstances>
      </group>
    </>
  )
}

/** One ring, kept ready and replayed on every click, so clicking allocates nothing on the GPU. */
function TargetRipple() {
  const mesh = useRef<Mesh>(null)
  const age = useRef(1)
  const seen = useRef(0)

  useFrame((_, delta) => {
    const target = mesh.current
    if (!target) return
    const { ripple } = useGameStore.getState()
    if (ripple && ripple.id !== seen.current) {
      target.position.set(ripple.x, 0.06, ripple.z)
      age.current = 0
    }
    seen.current = ripple?.id ?? 0
    age.current += frameTime(delta)
    const progress = Math.min(1, age.current / 0.7)
    target.scale.setScalar(0.3 + progress * 1.3)
    target.visible = progress < 1
  })

  return (
    <mesh ref={mesh} visible={false} rotation-x={-Math.PI / 2} raycast={() => null}>
      <ringGeometry args={[0.55, 0.7, 40]} />
      <meshBasicMaterial color="#4f46e5" toneMapped={false} />
    </mesh>
  )
}

export const WorldEnvironment = memo(function WorldEnvironment({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      <fog attach="fog" args={['#e7ecff', 40, 90]} />
      <hemisphereLight args={['#f0f9ff', '#b6a4d6', 1.5]} />
      <directionalLight
        castShadow
        position={[12, 22, 10]}
        intensity={1.9}
        color="#fff1d6"
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-24}
        shadow-camera-right={24}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
        shadow-bias={-0.0004}
        shadow-radius={4}
      />
      <Terrain />
      {/* central plaza */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.035, 0]} receiveShadow raycast={() => null}>
        <circleGeometry args={[2.8, 48]} />
        <meshLambertMaterial color="#eef2ff" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.045, 0]} raycast={() => null}>
        <ringGeometry args={[2.35, 2.55, 48]} />
        <meshBasicMaterial color="#6366f1" toneMapped={false} />
      </mesh>
      {ZONES.map((zone) => (
        <ZonePulse key={zone.id} zone={zone} reducedMotion={reducedMotion} />
      ))}
      <Scenery />
      <Sky reducedMotion={reducedMotion} />
      <TargetRipple />
    </>
  )
})
