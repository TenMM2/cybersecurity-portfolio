/** The floating island: terrain, paths, scenery, sky objects and light. */
import { Instance, Instances } from '@react-three/drei'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'
import { useGameStore } from './gameStore'
import { Pulse } from './Pulse'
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
        <meshStandardMaterial color="#a7e8c3" roughness={0.95} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, 0]} receiveShadow raycast={() => null}>
        <ringGeometry args={[EDGE - 1, EDGE, 48]} />
        <meshStandardMaterial color="#fde7b0" roughness={0.95} />
      </mesh>
      {/* layered cliff below */}
      <mesh position={[0, -0.61, 0]}>
        <cylinderGeometry args={[EDGE, EDGE - 0.8, 1.2, 48, 1, true]} />
        <meshStandardMaterial color="#d9a273" flatShading />
      </mesh>
      <mesh position={[0, -2.5, 0]}>
        <cylinderGeometry args={[EDGE - 0.8, EDGE * 0.7, 2.6, 18, 1, true]} />
        <meshStandardMaterial color="#a8765a" flatShading />
      </mesh>
      <mesh position={[0, -8.3, 0]} rotation-x={Math.PI}>
        <coneGeometry args={[EDGE * 0.7, 9, 14, 3, true]} />
        <meshStandardMaterial color="#6d5a72" flatShading />
      </mesh>
    </group>
  )
}

function ZonePath({ zone, reducedMotion }: { zone: Zone; reducedMotion: boolean }) {
  const length = Math.hypot(zone.x, zone.z) - 3
  const angle = Math.atan2(zone.x, zone.z)
  const end = Math.hypot(zone.x, zone.z) - 2.8
  return (
    <>
      <group rotation-y={angle}>
        <mesh position={[0, 0.02, 1 + length / 2]} rotation-x={-Math.PI / 2} receiveShadow raycast={() => null}>
          <planeGeometry args={[1.7, length]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.8} />
        </mesh>
        {[-0.78, 0.78].map((x) => (
          <mesh key={x} position={[x, 0.03, 1 + length / 2]} rotation-x={-Math.PI / 2} raycast={() => null}>
            <planeGeometry args={[0.12, length]} />
            <meshBasicMaterial color={zone.color} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <Pulse
        from={[0, 0.12, 0]}
        to={[Math.sin(angle) * end, 0.12, Math.cos(angle) * end]}
        color={zone.color}
        size={0.12}
        offset={Math.abs(angle) / 7}
        paused={reducedMotion}
      />
    </>
  )
}

function Scenery() {
  return (
    <group>
      <Instances limit={TREES.length} castShadow>
        <cylinderGeometry args={[0.09, 0.13, 0.7, 6]} />
        <meshStandardMaterial color="#8b5e3c" flatShading />
        {TREES.map((tree, i) => (
          <Instance key={i} position={[tree.x, 0.35 * tree.size, tree.z]} scale={tree.size} />
        ))}
      </Instances>
      <Instances limit={TREES.length * 2} castShadow>
        <coneGeometry args={[0.62, 1.1, 7]} />
        <meshStandardMaterial flatShading />
        {TREES.flatMap((tree, i) => {
          const color = ['#34d399', '#10b981', '#2dd4bf', '#f9a8d4'][i % 4]
          return [
            <Instance key={`a${i}`} position={[tree.x, 1.05 * tree.size, tree.z]} scale={tree.size} color={color} />,
            <Instance key={`b${i}`} position={[tree.x, 1.6 * tree.size, tree.z]} scale={tree.size * 0.7} color={color} />,
          ]
        })}
      </Instances>
      <Instances limit={PEBBLES.length} castShadow>
        <dodecahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color="#cbd5e1" flatShading />
        {PEBBLES.map((rock, i) => (
          <Instance key={i} position={[rock.x, 0.12, rock.z]} scale={rock.size * 0.8} rotation={[i, i * 2, 0]} />
        ))}
      </Instances>
      {/* lamp pillars around the central plaza */}
      {ZONES.map((zone) => {
        const angle = Math.atan2(zone.x, zone.z) + Math.PI / 6
        return (
          <group key={zone.id} position={[Math.sin(angle) * 4, 0, Math.cos(angle) * 4]}>
            <mesh position={[0, 0.7, 0]} castShadow>
              <cylinderGeometry args={[0.12, 0.2, 1.4, 8]} />
              <meshStandardMaterial color="#e2e8f0" flatShading />
            </mesh>
            <mesh position={[0, 1.58, 0]}>
              <octahedronGeometry args={[0.22, 0]} />
              <meshBasicMaterial color={zone.color} toneMapped={false} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function Sky({ reducedMotion }: { reducedMotion: boolean }) {
  const crystals = useRef<Group>(null)
  const clouds = useRef<Group>(null)

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return
    crystals.current?.children.forEach((child, i) => {
      child.position.y = CRYSTALS[i].position[1] + Math.sin(clock.elapsedTime * 0.8 + i) * 0.35
      child.rotation.y += delta * 0.5
    })
    if (clouds.current) clouds.current.rotation.y += delta * 0.008
  })

  return (
    <>
      <group ref={crystals}>
        {CRYSTALS.map((crystal, i) => (
          <mesh key={i} position={[...crystal.position]} scale={[crystal.size, crystal.size * 1.8, crystal.size]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={crystal.color} emissive={crystal.color} emissiveIntensity={0.35} flatShading />
          </mesh>
        ))}
      </group>
      <group ref={clouds}>
        {CLOUDS.map((position, i) => (
          <group key={i} position={position}>
            {[-1.8, 0, 1.8].map((x, j) => (
              <mesh key={x} position={[x, j === 1 ? 0.5 : 0, 0]} scale={[1, 0.65, 1]} raycast={() => null}>
                <icosahedronGeometry args={[j === 1 ? 2 : 1.4, 1]} />
                <meshStandardMaterial color="#ffffff" emissive="#e0e7ff" emissiveIntensity={0.5} flatShading />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </>
  )
}

function Ripple({ x, z }: { x: number; z: number }) {
  const mesh = useRef<Mesh>(null)
  const age = useRef(0)

  useFrame((_, delta) => {
    if (!mesh.current) return
    age.current += delta
    const progress = Math.min(1, age.current / 0.7)
    mesh.current.scale.setScalar(0.3 + progress * 1.3)
    mesh.current.visible = progress < 1
  })

  return (
    <mesh ref={mesh} position={[x, 0.06, z]} rotation-x={-Math.PI / 2} raycast={() => null}>
      <ringGeometry args={[0.55, 0.7, 40]} />
      <meshBasicMaterial color="#4f46e5" toneMapped={false} />
    </mesh>
  )
}

function TargetRipple() {
  const ripple = useGameStore((s) => s.ripple)
  return ripple ? <Ripple key={ripple.id} x={ripple.x} z={ripple.z} /> : null
}

export function WorldEnvironment({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      <fog attach="fog" args={['#e7ecff', 40, 90]} />
      <hemisphereLight args={['#f0f9ff', '#b6a4d6', 1.5]} />
      <directionalLight
        castShadow
        position={[12, 22, 10]}
        intensity={1.9}
        color="#fff1d6"
        shadow-mapSize={[2048, 2048]}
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
        <meshStandardMaterial color="#eef2ff" />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.045, 0]} raycast={() => null}>
        <ringGeometry args={[2.35, 2.55, 48]} />
        <meshBasicMaterial color="#6366f1" toneMapped={false} />
      </mesh>
      {ZONES.map((zone) => (
        <ZonePath key={zone.id} zone={zone} reducedMotion={reducedMotion} />
      ))}
      <Scenery />
      <Sky reducedMotion={reducedMotion} />
      <TargetRipple />
    </>
  )
}
