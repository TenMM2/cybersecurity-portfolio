import { describe, expect, it } from 'vitest'
import { MAX_SHIFT, scrollShift } from './parallax'

describe('scrollShift', () => {
  it('is centred when the frame is in the middle of the viewport', () => {
    expect(scrollShift(300, 200, 800)).toBe(0)
  })

  it('moves in opposite directions on the way in and on the way out', () => {
    expect(scrollShift(800, 200, 800)).toBe(MAX_SHIFT)
    expect(scrollShift(-200, 200, 800)).toBe(-MAX_SHIFT)
  })

  it('never exceeds the margin that keeps the edges hidden', () => {
    expect(scrollShift(5000, 200, 800)).toBe(MAX_SHIFT)
    expect(scrollShift(-5000, 200, 800)).toBe(-MAX_SHIFT)
  })
})
