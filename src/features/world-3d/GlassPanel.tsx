import { Html, useCursor } from '@react-three/drei'
import { useContext, useState, type ReactNode, type RefObject } from 'react'
import { RASTER_SCALE, UNITS_PER_PIXEL, type PanelSize } from './dimensions'
import { Frame } from './Frame'
import { PanelLayerContext } from './panelLayer'
import type { Accent } from './theme'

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
  /** Colour family of the module the panel belongs to. */
  accent: Accent
}

/** Frosted white card of real HTML floating in the scene, with a colour-coded accent bar. */
export function GlassPanel({ position, rotationY = 0, size, children, post, onSelect, active, accent }: GlassPanelProps) {
  const layer = useContext(PanelLayerContext)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered && Boolean(onSelect))

  const [pixelsWide, pixelsHigh] = size
  const width = pixelsWide * UNITS_PER_PIXEL
  const height = pixelsHigh * UNITS_PER_PIXEL
  const highlighted = Boolean(active) || (hovered && Boolean(onSelect))

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Frame width={width} height={height} highlighted={highlighted} color={accent.main} />
      {post && (
        <mesh position={[0, -(position[1] + height / 2) / 2, -0.06]}>
          <cylinderGeometry args={[0.018, 0.018, position[1] - height / 2, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.4} roughness={0.45} />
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
            style={{ width: pixelsWide, height: pixelsHigh, transform: `scale(${RASTER_SCALE})`, transformOrigin: '0 0',
              outline: highlighted ? `2px solid ${accent.main}` : undefined,
              outlineOffset: -2,
            }}
            className="relative overflow-hidden rounded-xl bg-white/90 text-slate-900 shadow-xl ring-1 ring-slate-900/10 select-none"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5"
              style={{ background: `linear-gradient(90deg, ${accent.main}, ${accent.alt})` }}
            />
            {children}
          </div>
        </div>
      </Html>
    </group>
  )
}
