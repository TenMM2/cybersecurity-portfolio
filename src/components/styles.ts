export const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400'
export const button = `inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors ${focusRing}`
export const primaryButton = `${button} bg-sky-400 text-zinc-950 hover:bg-sky-300`
export const secondaryButton = `${button} border border-zinc-800 text-zinc-200 hover:border-zinc-600 hover:text-white`
export const textLink = `inline-flex items-center gap-1.5 rounded text-sm text-zinc-300 transition-colors hover:text-sky-400 ${focusRing}`
