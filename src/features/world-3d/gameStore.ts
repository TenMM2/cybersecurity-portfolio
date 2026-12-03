/** State of the island. Per-frame values are plain mutable objects; only UI-relevant ones are reactive. */
import { create } from 'zustand'
import type { ZoneId } from '../../i18n/content'
import { createPlayer, teleportPlayer } from './movement'
import { ZONES } from './zones'

export const player = createPlayer()
/** Third-person camera angles, changed by dragging and by teleporting. */
export const view = { yaw: 0, pitch: 0.62, distance: 13.5 }

interface GameState {
  nearZone: ZoneId | null
  discovered: ZoneId[]
  /** Zone whose panel was closed by the visitor; cleared when they leave it. */
  dismissed: ZoneId | null
  /** Changes on every click on the ground, to replay the target ripple. */
  ripple: { id: number; x: number; z: number } | null
  enterZone: (zone: ZoneId | null) => void
  dismiss: () => void
  walkTo: (x: number, z: number) => void
  teleport: (zone: ZoneId) => void
}

export const useGameStore = create<GameState>()((set) => ({
  nearZone: null,
  discovered: [],
  dismissed: null,
  ripple: null,
  enterZone: (zone) =>
    set((state) => ({
      nearZone: zone,
      dismissed: null,
      discovered: zone && !state.discovered.includes(zone) ? [...state.discovered, zone] : state.discovered,
    })),
  dismiss: () => set((state) => ({ dismissed: state.nearZone })),
  walkTo: (x, z) => {
    player.target = { x, z }
    set((state) => ({ ripple: { id: (state.ripple?.id ?? 0) + 1, x, z } }))
  },
  teleport: (id) => {
    const zone = ZONES.find((candidate) => candidate.id === id)
    if (!zone) return
    teleportPlayer(player, zone)
    // Put the camera behind the explorer, looking at the zone.
    view.yaw = Math.atan2(player.x - zone.x, player.z - zone.z)
    set({ dismissed: null, ripple: null })
  },
}))
