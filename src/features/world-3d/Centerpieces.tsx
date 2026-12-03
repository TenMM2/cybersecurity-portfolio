/** The sculpture at the heart of each zone. `active` speeds them up and lights their details. */
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { DoubleSide, type Group } from 'three'
import { frameTime } from './smoothing'
import type { Zone } from './zones'

interface PieceProps {
  zone: Zone
  active: boolean
  reducedMotion: boolean
}

/** Rotates its children around the vertical axis. */
function Spin({ speed, paused, children }: { speed: number; paused: boolean; children: React.ReactNode }) {
  const group = useRef<Group>(null)
  useFrame((_, delta) => {
    if (group.current && !paused) group.current.rotation.y += frameTime(delta) * speed
  })
  return <group ref={group}>{children}</group>
}

function Solid({ color, glow = 0 }: { color: string; glow?: number }) {
  return <meshLambertMaterial color={color} emissive={color} emissiveIntensity={glow} />
}

/** Incident desk: an SLA clock with a warning beacon and a stack of tickets. */
export function Incidents({ zone, active, reducedMotion }: PieceProps) {
  const hand = useRef<Group>(null)
  useFrame((_, delta) => {
    if (hand.current && !reducedMotion) hand.current.rotation.z -= frameTime(delta) * (active ? 4 : 0.6)
  })
  return (
    <group>
      <group position={[0, 1.6, 0]}>
        <mesh castShadow>
          <torusGeometry args={[0.85, 0.13, 16, 48]} />
          <Solid color={zone.color} glow={active ? 0.5 : 0.1} />
        </mesh>
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.78, 0.78, 0.1, 40]} />
          <meshLambertMaterial color="#ffffff" />
        </mesh>
        {[0.07, -0.07].map((z) => (
          <group key={z} ref={z > 0 ? hand : undefined} position={[0, 0, z]}>
            <mesh position={[0, 0.28, 0]}>
              <boxGeometry args={[0.07, 0.58, 0.03]} />
              <Solid color={zone.alt} />
            </mesh>
          </group>
        ))}
      </group>
      <mesh position={[0, 2.75, 0]}>
        <sphereGeometry args={[0.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshBasicMaterial color={active ? '#ef4444' : '#fca5a5'} toneMapped={false} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0.95, 0.1 + i * 0.17, 0.5]} rotation-y={i * 0.35} castShadow>
          <boxGeometry args={[0.75, 0.12, 0.45]} />
          <Solid color={i % 2 ? zone.alt : '#e0f2fe'} />
        </mesh>
      ))}
    </group>
  )
}

/** Procurement: three coin columns (three currencies) under an approval stamp. */
export function Procurement({ zone, active, reducedMotion }: PieceProps) {
  return (
    <group>
      {[3, 6, 4].map((coins, column) => (
        <group key={column} position={[(column - 1) * 0.85, 0, column === 1 ? -0.25 : 0.25]}>
          {Array.from({ length: coins }, (_, i) => (
            <mesh key={i} position={[0, 0.12 + i * 0.22, 0]} castShadow>
              <cylinderGeometry args={[0.36, 0.36, 0.17, 28]} />
              <Solid color={['#fbbf24', zone.color, '#38bdf8'][column]} glow={active ? 0.3 : 0.05} />
            </mesh>
          ))}
        </group>
      ))}
      <group position={[0, 2.2, 0]}>
        <Spin speed={active ? 2 : 0.5} paused={reducedMotion}>
          <mesh castShadow>
            <torusGeometry args={[0.45, 0.09, 12, 40]} />
            <Solid color={zone.alt} glow={0.3} />
          </mesh>
          <mesh position={[-0.09, -0.06, 0]} rotation-z={-0.75}>
            <boxGeometry args={[0.12, 0.26, 0.12]} />
            <Solid color={zone.color} glow={0.4} />
          </mesh>
          <mesh position={[0.1, 0.02, 0]} rotation-z={0.8}>
            <boxGeometry args={[0.12, 0.46, 0.12]} />
            <Solid color={zone.color} glow={0.4} />
          </mesh>
        </Spin>
      </group>
    </group>
  )
}

/** Academic records: a stack of volumes with a mortarboard floating above. */
export function Records({ zone, active, reducedMotion }: PieceProps) {
  return (
    <group>
      {[zone.color, zone.alt, '#fda4af', zone.color].map((color, i) => (
        <group key={i} position={[0, 0.18 + i * 0.3, 0]} rotation-y={[0.1, -0.25, 0.3, -0.05][i]}>
          <mesh castShadow>
            <boxGeometry args={[1.7 - i * 0.12, 0.26, 1.15]} />
            <Solid color={color} />
          </mesh>
          <mesh position={[0.04, 0, 0.02]}>
            <boxGeometry args={[1.66 - i * 0.12, 0.18, 1.16]} />
            <meshLambertMaterial color="#fffbeb" />
          </mesh>
        </group>
      ))}
      <group position={[0, 2.15, 0]}>
        <Spin speed={active ? 1.6 : 0.4} paused={reducedMotion}>
          <mesh castShadow>
            <boxGeometry args={[1.3, 0.09, 1.3]} />
            <Solid color="#312e81" />
          </mesh>
          <mesh position={[0, -0.2, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.42, 0.32, 24]} />
            <Solid color="#312e81" />
          </mesh>
          <mesh position={[0.62, -0.25, 0.62]}>
            <cylinderGeometry args={[0.035, 0.08, 0.5, 8]} />
            <Solid color="#fbbf24" glow={active ? 0.8 : 0.3} />
          </mesh>
        </Spin>
      </group>
    </group>
  )
}

/** HabitWorkspace: laptop, phone and a habit grid that fills in when visited. */
export function Habits({ zone, active }: PieceProps) {
  return (
    <group>
      <mesh position={[0, 0.12, 0.15]} castShadow>
        <boxGeometry args={[1.8, 0.1, 1]} />
        <Solid color="#cbd5e1" />
      </mesh>
      <group position={[0, 0.16, -0.32]} rotation-x={-0.18}>
        <mesh position={[0, 0.65, 0]} castShadow>
          <boxGeometry args={[1.8, 1.3, 0.08]} />
          <Solid color="#1e1b4b" />
        </mesh>
        {Array.from({ length: 12 }, (_, i) => {
          const done = active || [0, 1, 5, 6].includes(i)
          return (
            <mesh key={i} position={[-0.57 + (i % 4) * 0.38, 1.02 - Math.floor(i / 4) * 0.37, 0.06]}>
              <boxGeometry args={[0.28, 0.28, 0.03]} />
              <meshBasicMaterial color={done ? (i % 3 ? '#818cf8' : zone.alt) : '#475569'} toneMapped={false} />
            </mesh>
          )
        })}
      </group>
      <group position={[1.25, 0.65, 0.35]} rotation-y={-0.45}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 1.1, 0.09]} />
          <Solid color={zone.color} />
        </mesh>
        <mesh position={[0, 0, 0.055]}>
          <planeGeometry args={[0.45, 0.94]} />
          <meshBasicMaterial color="#eef2ff" toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

/** AI engineering lab: a core with three agents orbiting it on their own rings. */
export function AiLab({ zone, active, reducedMotion }: PieceProps) {
  const orbits = useRef<Group>(null)
  const core = useRef<Group>(null)
  useFrame((_, delta) => {
    if (reducedMotion) return
    const speed = active ? 1.8 : 0.5
    const rings = orbits.current?.children
    for (let i = 0; rings && i < rings.length; i++) rings[i].children[0].rotation.z += frameTime(delta) * speed * (1 + i * 0.25)
    if (core.current) core.current.rotation.y += frameTime(delta) * speed
  })
  return (
    <group position={[0, 1.7, 0]}>
      <group ref={core}>
        <mesh castShadow>
          <icosahedronGeometry args={[0.55, 0]} />
          <meshLambertMaterial color={zone.color} emissive={zone.color} emissiveIntensity={active ? 0.7 : 0.25} flatShading />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshBasicMaterial color={zone.alt} wireframe />
        </mesh>
      </group>
      <group ref={orbits}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[Math.PI / 2 + (i - 1) * 0.55, (i * Math.PI) / 3, 0]}>
            <group rotation-z={(i * Math.PI * 2) / 3}>
              <mesh>
                <torusGeometry args={[1.35 + i * 0.12, 0.018, 8, 72]} />
                <meshBasicMaterial color={i % 2 ? zone.color : zone.alt} />
              </mesh>
              {/* one agent riding the ring */}
              <group position={[1.35 + i * 0.12, 0, 0]}>
                <mesh castShadow>
                  <sphereGeometry args={[0.2, 20, 16]} />
                  <Solid color={['#10b981', '#8b5cf6', '#38bdf8'][i]} glow={0.5} />
                </mesh>
              </group>
            </group>
          </group>
        ))}
      </group>
    </group>
  )
}

/** Profile portal: a glowing arch with a slowly turning veil. */
export function Portal({ zone, active, reducedMotion }: PieceProps) {
  const veil = useRef<Group>(null)
  useFrame((_, delta) => {
    if (veil.current && !reducedMotion) veil.current.rotation.z += frameTime(delta) * (active ? 1.2 : 0.3)
  })
  return (
    // The arch faces the island centre.
    <group rotation-y={Math.atan2(-zone.x, -zone.z)}>
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} position={[x, 0.85, 0]} castShadow>
          <boxGeometry args={[0.38, 1.7, 0.45]} />
          <Solid color="#ffffff" />
        </mesh>
      ))}
      <mesh position={[0, 1.7, 0]} castShadow>
        <torusGeometry args={[1.5, 0.2, 16, 48, Math.PI]} />
        <Solid color={zone.color} glow={active ? 0.7 : 0.25} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <torusGeometry args={[1.22, 0.07, 10, 48, Math.PI]} />
        <Solid color={zone.alt} glow={0.6} />
      </mesh>
      <group ref={veil} position={[0, 1.6, 0]}>
        {[1, 0.68, 0.36].map((radius, i) => (
          <mesh key={radius} position={[0, 0, i * 0.01]} rotation-z={i * 2}>
            <ringGeometry args={[radius - 0.2, radius, 40, 1, 0, Math.PI * 1.6]} />
            <meshBasicMaterial
              color={i % 2 ? zone.color : zone.alt}
              transparent
              opacity={active ? 0.75 : 0.35}
              side={DoubleSide}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
