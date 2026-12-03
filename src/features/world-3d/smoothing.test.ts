import { describe, expect, it } from 'vitest'
import { approach, frameTime, MAX_FRAME, smooth2 } from './smoothing'

describe('frameTime', () => {
  it('caps a long frame so nothing can jump', () => {
    expect(frameTime(0.5)).toBe(MAX_FRAME)
    expect(frameTime(0.016)).toBe(0.016)
  })
})

describe('approach', () => {
  it('lands in the same place whatever the frame rate', () => {
    const one = approach(5, 1 / 30)
    const half = approach(5, 1 / 60)
    expect(1 - (1 - half) ** 2).toBeCloseTo(one)
  })
})

describe('smooth2', () => {
  it('starts gently, never overshoots and arrives', () => {
    const state = { lead: 0, value: 0 }
    smooth2(state, 100, 6, 1 / 60)
    expect(state.value).toBeLessThan(1.5)
    for (let i = 0; i < 240; i++) {
      smooth2(state, 100, 6, 1 / 60)
      expect(state.value).toBeLessThanOrEqual(100)
    }
    expect(state.value).toBeGreaterThan(99)
  })
})
