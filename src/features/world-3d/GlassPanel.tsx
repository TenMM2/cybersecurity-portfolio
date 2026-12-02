import { Html, useCursor } from '@react-three/drei'
import { useContext, useState, type ReactNode, type RefObject } from 'react'
import { RASTER_SCALE, UNITS_PER_PIXEL, type PanelSize } from './dimensions'
import { Frame } from './Frame'
import { PanelLayerContext } from './panelLayer'

interface GlassPanelProps {
  position: [number, number, number]
  rotationY?: number
  size: PanelSize
  children: ReactNode
  /** Adds a thin metallic post from the floor to the panel. */
  post?: boolean
  /** Makes the whole panel clickable, with a hover state. */
  onSelect?: () => void
  /** Marks the panel as the camera's current focus. */
  active?: boolean
}

/** Dark glass panel of real HTML floating in the scene on a metallic frame. */
export function GlassPanel({ position, rotationY = 0, size, children, post, onSelect, active }: GlassPanelProps) {
  const layer = useContext(PanelLayerContext)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered && Boolean(onSelect))

  const [pixelsWide, pixelsHigh] = size
  const width = pixelsWide * UNITS_PER_PIXEL
  const height = pixelsHigh * UNITS_PER_PIXEL
  const highlighted = Boolean(active) || (hovered && Boolean(onSelect))

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Frame width={width} height={height} highlighted={highlighted} />
      {post && (
        <mesh position={[0, -(position[1] + height / 2) / 2, -0.06]}>
          <cylinderGeometry args={[0.018, 0.018, position[1] - height / 2, 12]} />
          <meshStandardMaterial color="#71717a" metalness={1} roughness={0.35} />
        </mesh>
      )}
      {onSelect && (
        <mesh
          onClick={(event) => {
            event.stopPropagation()
            onSelect()
          }}
          onPointerOver={(event) => {
            event.stopPropagation()
            setHovered(true)
          }}
          onPointerOut={() => setHovered(false)}
        >
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
      <Html
        transform
        portal={(layer ?? undefined) as RefObject<HTMLElement> | undefined}
        distanceFactor={(UNITS_PER_PIXEL / RASTER_SCALE) * 400}
        zIndexRange={[10, 0]}
        // Panels never capture the pointer, so dragging over them still orbits; links opt back in.
        pointerEvents="none"
      >
        <div style={{ width: pixelsWide * RASTER_SCALE, height: pixelsHigh * RASTER_SCALE }}>
          <div
            style={{ width: pixelsWide, height: pixelsHigh, transform: `scale(${RASTER_SCALE})`, transformOrigin: '0 0' }}
            className={`overflow-hidden rounded-lg border bg-linear-to-br from-zinc-800/80 to-zinc-900/80 text-zinc-100 transition-colors duration-200 select-none ${
              highlighted ? 'border-sky-400/60' : 'border-white/10'
            }`}
          >
            {children}
          </div>
        </div>
      </Html>
    </group>
  )
}
