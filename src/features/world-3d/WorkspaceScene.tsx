import { Canvas } from '@react-three/fiber'
import { useState } from 'react'
import { content } from '../../i18n/content'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { FollowCamera } from './FollowCamera'
import { Hud } from './Hud'
import { Player } from './Player'
import { StaticShadows } from './StaticShadows'
import { WorldEnvironment } from './WorldEnvironment'
import { WorldZones } from './WorldZones'
import { ZonePanel } from './ZonePanel'

function supportsWebGL() {
  const context = document.createElement('canvas').getContext('webgl2')
  context?.getExtension('WEBGL_lose_context')?.loseContext()
  return context !== null
}

export default function WorkspaceScene() {
  const t = content[usePortfolioStore((s) => s.lang)]
  const [webgl] = useState(supportsWebGL)
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // Renderer creation fails asynchronously, out of reach of error boundaries, so check first.
  if (!webgl) throw new Error('WebGL 2 is not available')

  return (
    <main
      data-theme="light"
      className="relative h-dvh w-full overflow-hidden bg-linear-to-b from-[#a5c8ff] via-[#dbe4ff] to-[#fdf2f8] text-slate-900 select-none"
    >
      <Hud t={t} />
      <div className="absolute inset-0 touch-none">
        <Canvas shadows="percentage" dpr={[1, 1.5]} camera={{ fov: 45, position: [0, 8, 14], near: 0.5, far: 160 }}>
          <WorldEnvironment reducedMotion={reducedMotion} />
          <WorldZones t={t} reducedMotion={reducedMotion} />
          <Player reducedMotion={reducedMotion} />
          <FollowCamera reducedMotion={reducedMotion} />
          <StaticShadows />
        </Canvas>
      </div>
      <ZonePanel t={t} />
    </main>
  )
}
