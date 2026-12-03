/** Pure movement rules for the explorer: no three.js, so they can be tested on their own. */
import type { ZoneId } from '../../i18n/content'
import { arrivalPoint, ENTER_RADIUS, ISLAND_RADIUS, LEAVE_RADIUS, OBSTACLE_RADIUS, ZONES, type Zone } from './zones'

export const MAX_SPEED = 7
/** Higher values reach the wanted velocity sooner. */
const RESPONSE = 6

export interface PlayerBody {
  x: number
  z: number
  vx: number
  vz: number
  /** Angle the explorer faces; 0 looks towards +z. */
  heading: number
  /** Point being walked to after a click. */
  target: { x: number; z: number } | null
  /** Seconds spent walking to a target without making progress. */
  stalled: number
}

export interface Keys {
  up: boolean
  down: boolean
  left: boolean
  right: boolean
}

export function createPlayer(): PlayerBody {
  return { x: 0, z: 3, vx: 0, vz: 0, heading: Math.PI, target: null, stalled: 0 }
}

/** Turns held keys into a unit direction relative to where the camera is looking. */
export function inputDirection(keys: Keys, cameraYaw: number) {
  const ahead = Number(keys.up) - Number(keys.down)
  const side = Number(keys.right) - Number(keys.left)
  const x = -Math.sin(cameraYaw) * ahead + Math.cos(cameraYaw) * side
  const z = -Math.cos(cameraYaw) * ahead - Math.sin(cameraYaw) * side
  const length = Math.hypot(x, z)
  return length > 0 ? { x: x / length, z: z / length } : { x: 0, z: 0 }
}

/** Pushes a point out of every centrepiece and back inside the island. */
export function resolveCollisions(x: number, z: number) {
  for (const zone of ZONES) {
    const dx = x - zone.x
    const dz = z - zone.z
    const distance = Math.hypot(dx, dz)
    if (distance < OBSTACLE_RADIUS) {
      const scale = OBSTACLE_RADIUS / (distance || 1)
      x = zone.x + (distance ? dx * scale : OBSTACLE_RADIUS)
      z = zone.z + dz * scale
    }
  }
  const radius = Math.hypot(x, z)
  if (radius > ISLAND_RADIUS) {
    x *= ISLAND_RADIUS / radius
    z *= ISLAND_RADIUS / radius
  }
  return { x, z }
}

/** Advances the explorer by `dt` seconds. `direction` comes from the keyboard and wins over a click. */
export function stepPlayer(player: PlayerBody, direction: { x: number; z: number }, dt: number) {
  let wantedX = direction.x * MAX_SPEED
  let wantedZ = direction.z * MAX_SPEED

  if (direction.x !== 0 || direction.z !== 0) {
    player.target = null
  } else if (player.target) {
    const dx = player.target.x - player.x
    const dz = player.target.z - player.z
    const distance = Math.hypot(dx, dz)
    if (distance < 0.2) {
      player.target = null
    } else {
      // Slow down over the last couple of units so the explorer settles on the spot.
      const speed = Math.min(MAX_SPEED, distance * 3)
      wantedX = (dx / distance) * speed
      wantedZ = (dz / distance) * speed
    }
  }

  const blend = 1 - Math.exp(-RESPONSE * dt)
  player.vx += (wantedX - player.vx) * blend
  player.vz += (wantedZ - player.vz) * blend

  const beforeX = player.x
  const beforeZ = player.z
  const next = resolveCollisions(player.x + player.vx * dt, player.z + player.vz * dt)
  player.x = next.x
  player.z = next.z

  // Drop a target that is blocked, instead of pushing against the obstacle forever.
  const moved = Math.hypot(player.x - beforeX, player.z - beforeZ)
  player.stalled = player.target && moved < 0.4 * dt ? player.stalled + dt : 0
  if (player.stalled > 0.5) {
    player.target = null
    player.stalled = 0
  }

  if (Math.hypot(player.vx, player.vz) > 0.3) {
    const wanted = Math.atan2(player.vx, player.vz)
    // Shortest way round, so turning never spins the long way.
    const turn = Math.atan2(Math.sin(wanted - player.heading), Math.cos(wanted - player.heading))
    player.heading += turn * (1 - Math.exp(-10 * dt))
  }
}

export function teleportPlayer(player: PlayerBody, zone: Zone) {
  const point = arrivalPoint(zone)
  player.x = point.x
  player.z = point.z
  player.vx = 0
  player.vz = 0
  player.target = null
  player.heading = Math.atan2(zone.x - point.x, zone.z - point.z)
}

/** The zone the explorer is in. The current one is kept a little longer to avoid flickering. */
export function zoneAt(x: number, z: number, current: ZoneId | null): ZoneId | null {
  const found = ZONES.find(
    (zone) => Math.hypot(x - zone.x, z - zone.z) <= (zone.id === current ? LEAVE_RADIUS : ENTER_RADIUS),
  )
  return found?.id ?? null
}
