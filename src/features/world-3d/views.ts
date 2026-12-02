import { MathUtils, Vector3 } from 'three'
import type { CameraView } from '../../store/usePortfolioStore'
import { PROJECT_PANEL, UNITS_PER_PIXEL } from './dimensions'

type Vec3 = [number, number, number]

export const FOV = 40

const ARC_RADIUS = 5
const ARC_ANGLES = [-40, -13, 13, 40].map((degrees) => MathUtils.degToRad(degrees))

/** Project panels sit on a gentle semicircle and face its centre. */
export const PROJECT_SLOTS = ARC_ANGLES.map((angle, index) => ({
  position: [ARC_RADIUS * Math.sin(angle), index % 2 === 0 ? 1.55 : 2.1, -ARC_RADIUS * Math.cos(angle)] as Vec3,
  rotationY: -angle,
}))

export const HERO_POSITION: Vec3 = [0, 3.75, -5.6]
export const CONTACT_POSITION: Vec3 = [-6.2, 1.55, -1.6]
export const CONTACT_ROTATION_Y = 0.6
export const CLUSTER_POSITION: Vec3 = [5.8, 2.75, -1.6]
export const WORKFLOW_POSITION: Vec3 = [5.8, 0.8, -1.6]
export const WORKFLOW_ROTATION_Y = -0.6

interface Framing {
  target: Vec3
  /** Direction from the target towards the camera. */
  direction: Vec3
  /** Half extents that must stay visible; the camera backs away on narrow screens. */
  halfWidth: number
  halfHeight: number
}

const presets: Record<CameraView, Framing> = {
  overview: { target: [0, 1.2, -2.4], direction: [0, 0.5, 1], halfWidth: 9.4, halfHeight: 3.4 },
  projects: { target: [0, 1.9, -4.3], direction: [0, 0.1, 1], halfWidth: 5.6, halfHeight: 2.6 },
  'ai-pipeline': { target: [5.8, 1.55, -1.6], direction: [-0.56, 0.15, 0.83], halfWidth: 2.3, halfHeight: 2.3 },
  contact: { target: [-6.2, 1.55, -1.6], direction: [0.56, 0.12, 0.83], halfWidth: 1.3, halfHeight: 1 },
}

function projectFraming(index: number): Framing {
  const { position, rotationY } = PROJECT_SLOTS[index]
  return {
    target: position,
    direction: [Math.sin(rotationY), 0.06, Math.cos(rotationY)],
    halfWidth: (PROJECT_PANEL[0] * UNITS_PER_PIXEL) / 2 + 0.4,
    halfHeight: (PROJECT_PANEL[1] * UNITS_PER_PIXEL) / 2 + 0.55,
  }
}

/** Camera position and look-at point that frame a preset (or one project) for a given aspect ratio. */
export function getCameraGoal(view: CameraView, focusedProject: number | null, aspect: number) {
  const framing = view === 'projects' && focusedProject !== null ? projectFraming(focusedProject) : presets[view]
  const tan = Math.tan(MathUtils.degToRad(FOV / 2))
  const distance = Math.max(framing.halfWidth / (tan * aspect), framing.halfHeight / tan)
  const target = new Vector3(...framing.target)
  const position = new Vector3(...framing.direction).normalize().multiplyScalar(distance).add(target)
  return { target, position }
}

export const START_POSITION: Vec3 = [0, 10, 26]
export const START_TARGET: Vec3 = presets.overview.target
