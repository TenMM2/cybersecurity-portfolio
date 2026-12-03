/** Largest scroll offset in percent of the image; its 1.14 enlargement hides up to 7. */
export const MAX_SHIFT = 6.5

/** Offset for a frame, from +MAX_SHIFT (entering below) through 0 (centred) to -MAX_SHIFT (leaving above). */
export function scrollShift(top: number, height: number, viewport: number) {
  const progress = (top + height / 2 - viewport / 2) / (viewport / 2)
  return Math.max(-1, Math.min(1, progress)) * MAX_SHIFT
}
