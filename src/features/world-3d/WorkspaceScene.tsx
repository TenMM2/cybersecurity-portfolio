import { Environment, Lightformer, Sparkles } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useRef, useState } from 'react'
import { content } from '../../i18n/content'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { CameraRig } from './CameraRig'
import { CONTACT_PANEL, HERO_PANEL, PROJECT_PANEL, WORKFLOW_PANEL } from './dimensions'
import { GlassPanel } from './GlassPanel'
import { Hud } from './Hud'
import { NodeCluster } from './NodeCluster'
import { Pathways } from './Pathways'
import { Platform } from './Platform'
import { AI_ACCENT, PROFILE_ACCENT, PROJECT_ACCENTS } from './theme'
import { Totem } from './Totem'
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
    <main data-theme="light" className="relative h-dvh w-full overflow-hidden bg-[#f8fafc] text-slate-900">
      <Hud t={t} />
      <div ref={panelLayer} className="relative size-full overflow-hidden bg-linear-to-b from-[#eef2ff] to-[#f8fafc]">
        <Canvas dpr={[1, 1.5]} camera={{ fov: FOV, position: START_POSITION }}>
          <PanelLayerContext value={panelLayer}>
            {/* Soft three-point studio light: ambient fill, warm key and coloured rims. */}
            <ambientLight intensity={0.9} />
            <directionalLight position={[5, 9, 6]} intensity={1.6} color="#fff1d6" />
            <pointLight position={[-9, 3, -6]} intensity={40} color="#38bdf8" />
            <pointLight position={[9, 3, -6]} intensity={40} color="#a78bfa" />
            <pointLight position={[0, 2, 5]} intensity={18} color="#fbbf24" />

            {/* Procedural reflections for the metal; no external files are loaded. */}
            <Environment resolution={128}>
              <Lightformer form="rect" intensity={2.2} position={[0, 6, 6]} scale={[14, 4, 1]} />
              <Lightformer form="rect" intensity={1.2} color="#bae6fd" position={[-8, 2, -2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
              <Lightformer form="rect" intensity={1.2} color="#ddd6fe" position={[8, 2, -2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
            </Environment>

            <Platform />
            <Pathways reducedMotion={reducedMotion} />
            <Sparkles
              count={50}
              scale={[18, 5, 12]}
              position={[0, 2.6, -2]}
              size={3}
              speed={reducedMotion ? 0 : 0.15}
              opacity={0.35}
              color="#818cf8"
            />

            <GlassPanel position={HERO_POSITION} size={HERO_PANEL} accent={PROFILE_ACCENT}>
              <HeroContent t={t} />
            </GlassPanel>

            {t.projects.items.map((project, index) => (
              <GlassPanel
                key={project.title}
                position={PROJECT_SLOTS[index].position}
                rotationY={PROJECT_SLOTS[index].rotationY}
                size={PROJECT_PANEL}
                accent={PROJECT_ACCENTS[index]}
                post
                active={focusedProject === index}
                onSelect={() => focusProject(index)}
              >
                <ProjectContent project={project} accent={PROJECT_ACCENTS[index]} />
              </GlassPanel>
            ))}

            <group position={CLUSTER_POSITION}>
              <NodeCluster t={t} reducedMotion={reducedMotion} />
            </group>
            <GlassPanel
              position={WORKFLOW_POSITION}
              rotationY={WORKFLOW_ROTATION_Y}
              size={WORKFLOW_PANEL}
              accent={AI_ACCENT}
              onSelect={() => setActiveCamera('ai-pipeline')}
            >
              <WorkflowContent t={t} />
            </GlassPanel>

            <GlassPanel position={CONTACT_POSITION} rotationY={CONTACT_ROTATION_Y} size={CONTACT_PANEL} accent={PROFILE_ACCENT} post>
              <ContactContent t={t} />
            </GlassPanel>
            <Totem reducedMotion={reducedMotion} />

            <CameraRig reducedMotion={reducedMotion} />
          </PanelLayerContext>
        </Canvas>
      </div>
    </main>
  )
}
