import { Canvas } from '@react-three/fiber'
import { useRef, useState } from 'react'
import { content } from '../../i18n/content'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { CameraRig } from './CameraRig'
import { Desk, Monitor } from './Furniture'
import { Hud } from './Hud'
import { NodeCluster } from './NodeCluster'
import { PanelLayerContext } from './panelLayer'
import { ContactPanel, WorkflowPanel } from './Panels'
import { CLUSTER_POSITION, CONTACT_POSITION, FOV, SIDE_PANEL_ANGLE } from './views'

const BACKGROUND = '#09090b'

function supportsWebGL() {
  const context = document.createElement('canvas').getContext('webgl2')
  context?.getExtension('WEBGL_lose_context')?.loseContext()
  return context !== null
}

export default function WorkspaceScene() {
  const t = content[usePortfolioStore((s) => s.lang)]
  const [webgl] = useState(supportsWebGL)
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  const panelLayer = useRef<HTMLDivElement>(null)

  // Renderer creation fails asynchronously, out of reach of error boundaries, so check first.
  if (!webgl) throw new Error('WebGL 2 is not available')

  const [x, y, z] = CLUSTER_POSITION

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-zinc-950">
      <Hud t={t} />
      <div ref={panelLayer} className="relative size-full overflow-hidden">
        <Canvas dpr={[1, 1.5]} camera={{ fov: FOV, position: [0, 4, 18] }}>
          <PanelLayerContext value={panelLayer}>
            <color attach="background" args={[BACKGROUND]} />
            <ambientLight intensity={0.6} />
            <hemisphereLight args={['#e4e4e7', BACKGROUND, 0.6]} />
            <directionalLight position={[4, 6, 5]} intensity={1.4} />
            <pointLight position={[0, 2.4, -1.4]} color="#38bdf8" intensity={8} distance={7} />

            <Desk />
            <Monitor t={t} />

            <group position={CLUSTER_POSITION}>
              <NodeCluster reducedMotion={reducedMotion} />
            </group>
            <group position={[x, y - 1.55, z]} rotation={[0, -SIDE_PANEL_ANGLE, 0]}>
              <WorkflowPanel t={t} />
            </group>

            <group position={CONTACT_POSITION} rotation={[0, SIDE_PANEL_ANGLE, 0]}>
              <ContactPanel t={t} />
            </group>

            <CameraRig reducedMotion={reducedMotion} />
          </PanelLayerContext>
        </Canvas>
      </div>
    </main>
  )
}
