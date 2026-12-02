import type { Content } from '../../i18n/content'
import { DESK_HEIGHT, SCREEN_HEIGHT, SCREEN_WIDTH } from './dimensions'
import { MonitorPanel } from './Panels'
import { MONITOR_POSITION } from './views'

function Block({
  position,
  size,
  color = '#18181b',
  metalness = 0.3,
}: {
  position: [number, number, number]
  size: [number, number, number]
  color?: string
  metalness?: number
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.55} metalness={metalness} />
    </mesh>
  )
}

export function Desk() {
  return (
    <group>
      <Block position={[0, DESK_HEIGHT, 0.2]} size={[6.4, 0.08, 2]} color="#27272a" />
      {[-3, 3].map((x) => (
        <Block key={x} position={[x, DESK_HEIGHT / 2, 0.2]} size={[0.08, DESK_HEIGHT, 1.7]} />
      ))}
      {/* Keyboard and trackpad */}
      <Block position={[0, 0.84, 0.75]} size={[2, 0.04, 0.6]} color="#3f3f46" />
      <Block position={[1.55, 0.84, 0.75]} size={[0.42, 0.03, 0.42]} color="#3f3f46" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[14, 64]} />
        <meshStandardMaterial color="#0f0f12" roughness={0.9} />
      </mesh>
      <gridHelper args={[28, 28, '#27272a', '#18181b']} />
    </group>
  )
}

export function Monitor({ t }: { t: Content }) {
  const [x, y, z] = MONITOR_POSITION
  const bottom = y - SCREEN_HEIGHT / 2

  return (
    <group>
      <Block position={[x, y, z - 0.05]} size={[SCREEN_WIDTH + 0.1, SCREEN_HEIGHT + 0.1, 0.08]} color="#3f3f46" metalness={0.7} />
      <Block position={[x, (bottom + DESK_HEIGHT) / 2, z - 0.15]} size={[0.22, bottom - DESK_HEIGHT, 0.08]} metalness={0.7} />
      <Block position={[x, DESK_HEIGHT + 0.06, z - 0.1]} size={[1.4, 0.04, 0.5]} metalness={0.7} />
      <group position={[x, y, z]}>
        <MonitorPanel t={t} />
      </group>
    </group>
  )
}
