import { Grid, RoundedBox } from '@react-three/drei'

const CENTRE: [number, number, number] = [0, 0, -2.7]
const WIDTH = 17.5
const DEPTH = 9.6

/** Clean floating slab with subtle grid lines; everything else in the scene stands on it. */
export function Platform() {
  const [x, , z] = CENTRE
  return (
    <group>
      <RoundedBox args={[WIDTH, 0.3, DEPTH]} radius={0.14} smoothness={4} position={[x, -0.15, z]}>
        <meshStandardMaterial color="#ffffff" emissive="#f1f5f9" emissiveIntensity={0.55} roughness={0.6} metalness={0} />
      </RoundedBox>
      <RoundedBox args={[WIDTH - 0.8, 0.14, DEPTH - 0.8]} radius={0.06} smoothness={3} position={[x, -0.38, z]}>
        <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
      </RoundedBox>
      <Grid
        args={[WIDTH - 0.3, DEPTH - 0.3]}
        position={[x, 0.012, z]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#dbe3ee"
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor="#94a3b8"
        fadeDistance={60}
        fadeStrength={0.4}
      />
    </group>
  )
}
