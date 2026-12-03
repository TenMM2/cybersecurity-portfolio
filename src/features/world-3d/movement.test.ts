import { describe, expect, it } from 'vitest'
import { createPlayer, inputDirection, resolveCollisions, stepPlayer, teleportPlayer, zoneAt } from './movement'
import { arrivalPoint, ISLAND_RADIUS, OBSTACLE_RADIUS, ZONES } from './zones'

const run = (player: ReturnType<typeof createPlayer>, seconds: number, x = 0, z = 0) => {
  for (let i = 0; i < seconds * 60; i++) stepPlayer(player, { x, z }, 1 / 60)
}

describe('zones', () => {
  it('has six zones, four of them projects', () => {
    expect(ZONES).toHaveLength(6)
    expect(ZONES.filter((zone) => zone.projectIndex !== undefined)).toHaveLength(4)
  })

  it('has arrival points inside their own zone and outside its centrepiece', () => {
    for (const zone of ZONES) {
      const point = arrivalPoint(zone)
      expect(zoneAt(point.x, point.z, null)).toBe(zone.id)
      expect(Math.hypot(point.x - zone.x, point.z - zone.z)).toBeGreaterThan(OBSTACLE_RADIUS)
    }
  })

  it('keeps a zone active slightly beyond its entry radius', () => {
    const zone = ZONES[0]
    const x = zone.x + 5.4
    expect(zoneAt(x, zone.z, null)).toBeNull()
    expect(zoneAt(x, zone.z, zone.id)).toBe(zone.id)
  })
})

describe('inputDirection', () => {
  it('moves away from the camera with "up" and is normalised on diagonals', () => {
    const forward = inputDirection({ up: true, down: false, left: false, right: false }, 0)
    expect(forward.x).toBeCloseTo(0)
    expect(forward.z).toBeCloseTo(-1)
    const diagonal = inputDirection({ up: true, down: false, left: false, right: true }, 0)
    expect(Math.hypot(diagonal.x, diagonal.z)).toBeCloseTo(1)
    expect(diagonal.x).toBeGreaterThan(0)
  })

  it('follows the camera yaw', () => {
    const forward = inputDirection({ up: true, down: false, left: false, right: false }, Math.PI / 2)
    expect(forward.x).toBeCloseTo(-1)
    expect(forward.z).toBeCloseTo(0)
  })
})

describe('stepPlayer', () => {
  it('accelerates instead of jumping to full speed, then coasts to a stop', () => {
    const player = createPlayer()
    stepPlayer(player, { x: 1, z: 0 }, 1 / 60)
    const first = player.vx
    run(player, 1, 1, 0)
    expect(first).toBeLessThan(player.vx / 2)
    run(player, 2)
    expect(Math.hypot(player.vx, player.vz)).toBeLessThan(0.05)
  })

  it('walks to a clicked target and clears it on arrival', () => {
    const player = createPlayer()
    player.target = { x: 4, z: 3 }
    run(player, 4)
    expect(player.target).toBeNull()
    expect(Math.hypot(player.x - 4, player.z - 3)).toBeLessThan(0.3)
  })

  it('lets the keyboard override a click target', () => {
    const player = createPlayer()
    player.target = { x: 5, z: 3 }
    stepPlayer(player, { x: -1, z: 0 }, 1 / 60)
    expect(player.target).toBeNull()
  })

  it('never leaves the island or enters a centrepiece', () => {
    const player = createPlayer()
    run(player, 10, 1, 0)
    expect(Math.hypot(player.x, player.z)).toBeLessThanOrEqual(ISLAND_RADIUS + 1e-6)
    const zone = ZONES[1]
    const pushed = resolveCollisions(zone.x + 0.1, zone.z)
    expect(Math.hypot(pushed.x - zone.x, pushed.z - zone.z)).toBeCloseTo(OBSTACLE_RADIUS)
  })

  it('gives up on a target it cannot reach', () => {
    const player = createPlayer()
    player.target = { x: 100, z: player.z }
    run(player, 12)
    expect(player.target).toBeNull()
  })

  it('teleports to a zone facing it', () => {
    const player = createPlayer()
    player.vx = 3
    const zone = ZONES[2]
    teleportPlayer(player, zone)
    expect(player.vx).toBe(0)
    expect(zoneAt(player.x, player.z, null)).toBe(zone.id)
    expect(Math.sin(player.heading) * (zone.x - player.x) + Math.cos(player.heading) * (zone.z - player.z)).toBeGreaterThan(0)
  })
})
