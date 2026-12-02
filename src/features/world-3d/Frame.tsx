const THICKNESS = 0.014
const DEPTH = 0.04

/** Thin frame around a panel; glows in the module colour when the panel is hovered or focused. */
export function Frame({
  width,
  height,
  highlighted,
  color,
}: {
  width: number
  height: number
  highlighted: boolean
  color: string
}) {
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
            color={highlighted ? color : '#cbd5e1'}
            metalness={0.2}
            roughness={0.35}
            emissive={color}
            emissiveIntensity={highlighted ? 0.45 : 0}
          />
        </mesh>
      ))}
    </group>
  )
}
