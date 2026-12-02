import { Html, Line, useCursor } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useContext, useRef, useState, type RefObject } from 'react'
import { MathUtils, type Group, type Mesh } from 'three'
import type { Content } from '../../i18n/content'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { PanelLayerContext } from './panelLayer'

type Vec3 = [number, number, number]

// One node per workflow step, spread on a triangle around the centre.
const NODES: Vec3[] = [
  [0, 0.85, 0],
  [0.8, -0.45, 0.2],
  [-0.8, -0.45, -0.2],
]
const CENTRE: Vec3 = [0, 0, 0]

function Node({
  position,
  label,
  hovered,
  onHover,
  onSelect,
}: {
  position: Vec3
  label: string
  hovered: boolean
  onHover: (hovered: boolean) => void
  onSelect: () => void
}) {
  const layer = useContext(PanelLayerContext)
  const mesh = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (!mesh.current) return
    const scale = MathUtils.damp(mesh.current.scale.x, hovered ? 1.35 : 1, 8, delta)
    mesh.current.scale.setScalar(scale)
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
          color="#e4e4e7"
          metalness={0.85}
          roughness={0.25}
          emissive="#38bdf8"
          emissiveIntensity={hovered ? 0.9 : 0.15}
        />
      </mesh>
      <Html
        center
        position={[0, 0.38, 0]}
        portal={(layer ?? undefined) as RefObject<HTMLElement> | undefined}
        zIndexRange={[10, 0]}
        pointerEvents="none"
      >
        <span
          className={`block rounded border px-2 py-0.5 text-xs whitespace-nowrap transition-colors duration-200 select-none ${
            hovered ? 'border-sky-400/60 bg-zinc-950/80 text-white' : 'border-white/10 bg-zinc-950/50 text-zinc-300'
          }`}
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
  const [hovered, setHovered] = useState<number | null>(null)
  useCursor(hovered !== null)

  useFrame((_, delta) => {
    // Slow rotation that pauses while a node is being inspected.
    if (group.current && !reducedMotion && hovered === null) group.current.rotation.y += delta * 0.2
  })

  return (
    <group ref={group}>
      <Line points={[...NODES, NODES[0]]} color="#38bdf8" lineWidth={1.2} transparent opacity={0.7} />
      {NODES.map((position) => (
        <Line key={position.join()} points={[CENTRE, position]} color="#52525b" lineWidth={1} transparent opacity={0.8} />
      ))}
      <mesh>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#71717a" />
      </mesh>
      {NODES.map((position, index) => (
        <Node
          key={position.join()}
          position={position}
          label={`0${index + 1} · ${t.workflow.steps[index].title}`}
          hovered={hovered === index}
          onHover={(isHovered) => setHovered((current) => (isHovered ? index : current === index ? null : current))}
          onSelect={() => setActiveCamera('ai-pipeline')}
        />
      ))}
    </group>
  )
}
