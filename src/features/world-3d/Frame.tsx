const THICKNESS = 0.014
const DEPTH = 0.04

/** Thin metallic frame around a panel; lights up when the panel is hovered or focused. */
export function Frame({ width, height, highlighted }: { width: number; height: number; highlighted: boolean }) {
  const bars: { position: [number, number, number]; size: [number, number, number] }[] = [
    { position: [0, height / 2, 0], size: [width + THICKNESS, THICKNESS, DEPTH] },
    { position: [0, -height / 2, 0], size: [width + THICKNESS, THICKNESS, DEPTH] },
    { position: [-width / 2, 0, 0], size: [THICKNESS, height, DEPTH] },
    { position: [width / 2, 0, 0], size: [THICKNESS, height, DEPTH] },
  ]

  return (
    <group>
      {bars.map(({ position, size }) => (
        <mesh key={position.join()} position={position}>
          <boxGeometry args={size} />
          <meshStandardMaterial
            color="#a1a1aa"
            metalness={1}
            roughness={0.3}
            emissive="#38bdf8"
            emissiveIntensity={highlighted ? 0.55 : 0}
          />
        </mesh>
      ))}
    </group>
  )
}
