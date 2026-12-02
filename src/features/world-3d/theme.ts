/** One colour family per module: `main` for fills and glows, `alt` for gradients, `ink` for readable text on white. */
export interface Accent {
  main: string
  alt: string
  ink: string
}

const sky = { main: '#0ea5e9', ink: '#075985' }
const indigo = { main: '#6366f1', ink: '#3730a3' }
const emerald = { main: '#10b981', ink: '#065f46' }
const violet = { main: '#8b5cf6', ink: '#5b21b6' }
const amber = { main: '#f59e0b', ink: '#92400e' }
const teal = { main: '#14b8a6', ink: '#115e59' }

export const PROJECTS_ACCENT: Accent = { main: sky.main, alt: indigo.main, ink: sky.ink }
const PROJECTS_ACCENT_ALT: Accent = { main: indigo.main, alt: sky.main, ink: indigo.ink }
/** The four project cards alternate between the two project colours. */
export const PROJECT_ACCENTS: Accent[] = [PROJECTS_ACCENT, PROJECTS_ACCENT_ALT, PROJECTS_ACCENT, PROJECTS_ACCENT_ALT]

export const AI_ACCENT: Accent = { main: emerald.main, alt: violet.main, ink: emerald.ink }
export const AI_ACCENT_ALT: Accent = { main: violet.main, alt: emerald.main, ink: violet.ink }
export const PROFILE_ACCENT: Accent = { main: amber.main, alt: teal.main, ink: amber.ink }
export const TEAL_INK = teal.ink
