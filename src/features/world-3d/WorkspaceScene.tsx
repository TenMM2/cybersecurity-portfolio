import { Environment, Grid, Lightformer, Sparkles } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useRef, useState } from 'react'
import { content } from '../../i18n/content'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { CameraRig } from './CameraRig'
import { CONTACT_PANEL, HERO_PANEL, PROJECT_PANEL, WORKFLOW_PANEL } from './dimensions'
import { GlassPanel } from './GlassPanel'
import { Hud } from './Hud'
import { NodeCluster } from './NodeCluster'
import { PanelLayerContext } from './panelLayer'
import { ContactContent, HeroContent, ProjectContent, WorkflowContent } from './Panels'
import {
  CLUSTER_POSITION,
  CONTACT_POSITION,
  CONTACT_ROTATION_Y,
  FOV,
  HERO_POSITION,
  PROJECT_SLOTS,
  START_POSITION,
  WORKFLOW_POSITION,
  WORKFLOW_ROTATION_Y,
} from './views'

const BACKGROUND = '#09090b'

function supportsWebGL() {
  const context = document.createElement('canvas').getContext('webgl2')
  context?.getExtension('WEBGL_lose_context')?.loseContext()
  return context !== null
}

export default function WorkspaceScene() {
  const t = content[usePortfolioStore((s) => s.lang)]
  const focusedProject = usePortfolioStore((s) => s.focusedProject)
  const focusProject = usePortfolioStore((s) => s.focusProject)
  const setActiveCamera = usePortfolioStore((s) => s.setActiveCamera)
  const [webgl] = useState(supportsWebGL)
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const panelLayer = useRef<HTMLDivElement>(null)

  // Renderer creation fails asynchronously, out of reach of error boundaries, so check first.
  if (!webgl) throw new Error('WebGL 2 is not available')

  return (
    <main data-theme="dark" className="relative h-dvh w-full overflow-hidden bg-zinc-950 text-zinc-100">
      <Hud t={t} />
      <div ref={panelLayer} className="relative size-full overflow-hidden">
        <Canvas dpr={[1, 1.5]} camera={{ fov: FOV, position: START_POSITION }}>
          <PanelLayerContext value={panelLayer}>
            <color attach="background" args={[BACKGROUND]} />
            <ambientLight intensity={0.35} />
            <directionalLight position={[4, 8, 6]} intensity={0.9} />

            {/* Procedural reflections for the metal frames; no external files are loaded. */}
            <Environment resolution={128}>
              <Lightformer form="rect" intensity={2.5} position={[0, 6, 6]} scale={[12, 3, 1]} />
              <Lightformer form="rect" intensity={1.2} color="#7dd3fc" position={[-8, 2, -2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
              <Lightformer form="rect" intensity={1.2} color="#7dd3fc" position={[8, 2, -2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
            </Environment>

            <Grid
              infiniteGrid
              cellSize={0.6}
              cellThickness={0.6}
              cellColor="#1f1f23"
              sectionSize={3}
              sectionThickness={1}
              sectionColor="#3f3f46"
              fadeDistance={45}
              fadeStrength={1.6}
            />
            <Sparkles
              count={70}
              scale={[18, 5, 12]}
              position={[0, 2.6, -2]}
              size={2}
              speed={reducedMotion ? 0 : 0.15}
              opacity={0.3}
              color="#bae6fd"
            />

            <GlassPanel position={HERO_POSITION} size={HERO_PANEL}>
              <HeroContent t={t} />
            </GlassPanel>

            {t.projects.items.map((project, index) => (
              <GlassPanel
                key={project.title}
                position={PROJECT_SLOTS[index].position}
                rotationY={PROJECT_SLOTS[index].rotationY}
                size={PROJECT_PANEL}
                post
                active={focusedProject === index}
                onSelect={() => focusProject(index)}
              >
                <ProjectContent project={project} />
              </GlassPanel>
            ))}

            <group position={CLUSTER_POSITION}>
              <NodeCluster t={t} reducedMotion={reducedMotion} />
            </group>
            <GlassPanel
              position={WORKFLOW_POSITION}
              rotationY={WORKFLOW_ROTATION_Y}
              size={WORKFLOW_PANEL}
              onSelect={() => setActiveCamera('ai-pipeline')}
            >
              <WorkflowContent t={t} />
            </GlassPanel>

            <GlassPanel position={CONTACT_POSITION} rotationY={CONTACT_ROTATION_Y} size={CONTACT_PANEL} post>
              <ContactContent t={t} />
            </GlassPanel>

            <CameraRig reducedMotion={reducedMotion} />
          </PanelLayerContext>
        </Canvas>
      </div>
    </main>
  )
}
