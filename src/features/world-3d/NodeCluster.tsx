import { Html, Line, useCursor } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useContext, useRef, useState, type RefObject } from 'react'
import { MathUtils, type Group, type Mesh } from 'three'
import type { Content } from '../../i18n/content'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { PanelLayerContext } from './panelLayer'
import { Pulse } from './Pulse'
import { AI_ACCENT, AI_ACCENT_ALT, type Accent } from './theme'

type Vec3 = [number, number, number]

// One node per workflow step, in three tiers: top, and two lower ones on either side.
const NODES: Vec3[] = [
  [0, 0.85, 0],
  [0.8, -0.45, 0.2],
  [-0.8, -0.45, -0.2],
]
const CENTRE: Vec3 = [0, 0, 0]
const ACCENTS: Accent[] = [AI_ACCENT, AI_ACCENT_ALT, AI_ACCENT]

function Node({
  position,
  label,
  below,
  accent,
  hovered,
  reducedMotion,
  onHover,
  onSelect,
}: {
  position: Vec3
  label: string
  /** Lower nodes put their label underneath, so neighbouring labels never collide. */
  below: boolean
  accent: Accent
  hovered: boolean
  reducedMotion: boolean
  onHover: (hovered: boolean) => void
  onSelect: () => void
}) {
  const layer = useContext(PanelLayerContext)
  const mesh = useRef<Mesh>(null)
  const ring = useRef<Group>(null)

  useFrame((_, delta) => {
    if (mesh.current) mesh.current.scale.setScalar(MathUtils.damp(mesh.current.scale.x, hovered ? 1.35 : 1, 8, delta))
    if (ring.current && !reducedMotion) {
      ring.current.rotation.y += delta * 1.2
      ring.current.rotation.z += delta * 0.5
    }
  })

  return (
    <group position={position}>
      <mesh
        ref={mesh}
        onClick={(event) => {
          event.stopPropagation()
          onSelect()
        }}
        onPointerOver={(event) => {
          event.stopPropagation()
          onHover(true)
        }}
        onPointerOut={() => onHover(false)}
      >
        <icosahedronGeometry args={[0.17, 1]} />
        <meshStandardMaterial
          color={accent.main}
          metalness={0.3}
          roughness={0.35}
          emissive={accent.main}
          emissiveIntensity={hovered ? 0.7 : 0.25}
        />
      </mesh>
      <group ref={ring} rotation-x={Math.PI / 2.4}>
        <mesh>
          <torusGeometry args={[0.3, 0.012, 12, 64]} />
          <meshStandardMaterial color={accent.alt} emissive={accent.alt} emissiveIntensity={0.5} />
        </mesh>
      </group>
      <Html
        center
        position={[0, below ? -0.42 : 0.42, 0]}
        portal={(layer ?? undefined) as RefObject<HTMLElement> | undefined}
        zIndexRange={[10, 0]}
        pointerEvents="none"
      >
        <span
          className="block rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-slate-900 shadow-md transition-shadow duration-200 select-none"
          style={{ boxShadow: hovered ? `0 0 0 2px ${accent.main}` : '0 0 0 1px rgb(15 23 42 / 0.1)' }}
        >
          {label}
        </span>
      </Html>
    </group>
  )
}

export function NodeCluster({ t, reducedMotion }: { t: Content; reducedMotion: boolean }) {
  const setActiveCamera = usePortfolioStore((s) => s.setActiveCamera)
  const group = useRef<Group>(null)
  const core = useRef<Mesh>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  useCursor(hovered !== null)

  useFrame((_, delta) => {
    if (reducedMotion) return
    // Slow rotation that pauses while a node is being inspected.
    if (group.current && hovered === null) group.current.rotation.y += delta * 0.2
    if (core.current) core.current.rotation.x += delta * 0.8
  })

  return (
    <group ref={group}>
      <Line points={[...NODES, NODES[0]]} color={AI_ACCENT.main} lineWidth={1.6} transparent opacity={0.8} />
      {NODES.map((position, index) => (
        <Line key={position.join()} points={[CENTRE, position]} color={ACCENTS[index].alt} lineWidth={1.4} transparent opacity={0.7} />
      ))}
      {NODES.map((position, index) => (
        <Pulse
          key={`pulse-${position.join()}`}
          from={CENTRE}
          to={position}
          color={ACCENTS[index].alt}
          offset={index / 3}
          size={0.045}
          paused={reducedMotion}
        />
      ))}
      <mesh ref={core}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial color={AI_ACCENT_ALT.main} emissive={AI_ACCENT_ALT.main} emissiveIntensity={0.5} wireframe />
      </mesh>
      {NODES.map((position, index) => (
        <Node
          key={position.join()}
          position={position}
          below={index > 0}
          accent={ACCENTS[index]}
          reducedMotion={reducedMotion}
          label={`0${index + 1} · ${t.workflow.steps[index].title}`}
          hovered={hovered === index}
          onHover={(isHovered) => setHovered((current) => (isHovered ? index : current === index ? null : current))}
          onSelect={() => setActiveCamera('ai-pipeline')}
        />
      ))}
    </group>
  )
}
