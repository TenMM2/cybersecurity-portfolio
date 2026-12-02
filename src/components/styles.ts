export const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
export const button = `inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors ${focusRing}`
export const primaryButton = `${button} bg-accent-solid text-on-accent hover:brightness-110`
export const secondaryButton = `${button} border border-line text-fg hover:border-line-strong hover:bg-card-hover`
export const textLink = `inline-flex items-center gap-1.5 rounded text-sm text-fg/80 transition-colors hover:text-accent ${focusRing}`
