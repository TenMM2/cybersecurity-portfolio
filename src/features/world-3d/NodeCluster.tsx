import { Line } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

// One node per workflow step, linked in a loop around a wireframe core.
const NODES: [number, number, number][] = [
  [0, 0.7, 0],
  [0.62, -0.35, 0.25],
  [-0.62, -0.35, -0.25],
]

export function NodeCluster({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<Group>(null)

  useFrame((_, delta) => {
    if (group.current && !reducedMotion) group.current.rotation.y += delta * 0.25
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshBasicMaterial color="#52525b" wireframe />
      </mesh>
      <Line points={[...NODES, NODES[0]]} color="#38bdf8" lineWidth={1} transparent opacity={0.6} />
      {NODES.map((position) => (
        <group key={position.join()}>
          <Line points={[[0, 0, 0], position]} color="#3f3f46" lineWidth={1} />
          <mesh position={position}>
            <icosahedronGeometry args={[0.15, 0]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0369a1" emissiveIntensity={0.6} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  )
}
