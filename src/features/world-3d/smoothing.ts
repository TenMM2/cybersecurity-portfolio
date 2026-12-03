/** Frame-rate independent smoothing. Nothing here allocates, so it is safe inside `useFrame`. */
export const MAX_FRAME = 0.05

/** A long frame (hiccup, tab switch) is treated as a short one, so nothing jumps. */
export const frameTime = (delta: number) => Math.min(delta, MAX_FRAME)

/** Fraction of the remaining distance to cover in `dt` seconds with exponential damping. */
export const approach = (lambda: number, dt: number) => 1 - Math.exp(-lambda * dt)

/** Two chained dampings: unlike a single one, movement also starts gently. */
export function smooth2(state: { lead: number; value: number }, target: number, lambda: number, dt: number) {
  const k = approach(lambda, dt)
  state.lead += (target - state.lead) * k
  state.value += (state.lead - state.value) * k
  return state.value
}
