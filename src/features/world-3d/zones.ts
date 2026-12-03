import type { ZoneId } from '../../i18n/content'

export const ISLAND_RADIUS = 20
/** Distance at which a zone wakes up, and the slightly larger one at which it goes back to sleep. */
export const ENTER_RADIUS = 5
export const LEAVE_RADIUS = 5.8
/** Solid radius around each centrepiece. */
export const OBSTACLE_RADIUS = 2
const ZONE_DISTANCE = 14

export interface Zone {
  id: ZoneId
  x: number
  z: number
  /** Main colour, a companion for gradients, and a dark shade readable on white. */
  color: string
  alt: string
  ink: string
  /** Index into `content.projects.items` for project stations. */
  projectIndex?: number
}

/** Places a zone on a circle around the island centre; 0 degrees is straight ahead of the start. */
function at(degrees: number) {
  const angle = (degrees * Math.PI) / 180
  return { x: Math.sin(angle) * ZONE_DISTANCE, z: -Math.cos(angle) * ZONE_DISTANCE }
}

export const ZONES: Zone[] = [
  { id: 'portal', ...at(0), color: '#f59e0b', alt: '#14b8a6', ink: '#92400e' },
  { id: 'incidents', ...at(-60), color: '#0ea5e9', alt: '#6366f1', ink: '#075985', projectIndex: 0 },
  { id: 'procurement', ...at(-120), color: '#22c55e', alt: '#eab308', ink: '#166534', projectIndex: 1 },
  { id: 'ai-lab', ...at(180), color: '#8b5cf6', alt: '#10b981', ink: '#5b21b6' },
  { id: 'records', ...at(120), color: '#f43f5e', alt: '#fb923c', ink: '#9f1239', projectIndex: 2 },
  { id: 'habits', ...at(60), color: '#6366f1', alt: '#ec4899', ink: '#3730a3', projectIndex: 3 },
]

/** Where the explorer stands when visiting a zone: on the side facing the island centre. */
export function arrivalPoint(zone: Zone) {
  const scale = (ZONE_DISTANCE - 3.6) / ZONE_DISTANCE
  return { x: zone.x * scale, z: zone.z * scale }
}
