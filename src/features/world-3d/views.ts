import type { CameraView } from '../../store/usePortfolioStore'

type Vec3 = [number, number, number]

interface View {
  /** Point the camera looks at. */
  target: Vec3
  /** Direction from the target towards the camera. */
  direction: Vec3
  /** Half extents that must stay visible, used to back away on narrow screens. */
  halfWidth: number
  halfHeight: number
}

export const FOV = 40

export const MONITOR_POSITION: Vec3 = [0, 2.05, 0]
export const CLUSTER_POSITION: Vec3 = [4.4, 2.3, 0.2]
export const CONTACT_POSITION: Vec3 = [-4.4, 1.75, 0.4]

/** Y rotation that turns each side panel towards its camera preset. */
export const SIDE_PANEL_ANGLE = 0.29

export const views: Record<CameraView, View> = {
  overview: { target: [0, 1.6, 0], direction: [0, 0.2, 1], halfWidth: 5.8, halfHeight: 2.4 },
  projects: { target: [0, 2.05, 0.1], direction: [0, 0.04, 1], halfWidth: 2.65, halfHeight: 1.6 },
  'ai-pipeline': { target: [4.4, 1.75, 0.2], direction: [-0.3, 0.12, 1], halfWidth: 1.35, halfHeight: 2.05 },
  contact: { target: [-4.4, 1.75, 0.4], direction: [0.3, 0.1, 1], halfWidth: 1.15, halfHeight: 1.25 },
}
