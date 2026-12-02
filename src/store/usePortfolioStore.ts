import { create } from 'zustand'

export type Lang = 'en' | 'es'
export type Mode = '2d' | '3d'
export type Theme = 'light' | 'dark'
export type CameraView = 'overview' | 'projects' | 'ai-pipeline' | 'contact'

const THEME_KEY = 'theme'

/** The inline script in index.html has already applied the saved theme, so read it back from the page. */
function initialTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

interface PortfolioState {
  theme: Theme
  toggleTheme: () => void
  lang: Lang
  toggleLang: () => void
  mode: Mode
  setMode: (mode: Mode) => void
  activeCamera: CameraView
  /** Moves the camera to a preset. Selecting the current preset again flies back to it. */
  setActiveCamera: (activeCamera: CameraView) => void
  /** Index of the project panel the camera is focused on, or `null` for the whole group. */
  focusedProject: number | null
  /** Moves the camera to a single project panel. */
  focusProject: (index: number) => void
  /** Increments on every camera request so the rig only animates when asked to. */
  cameraRequest: number
}

export const usePortfolioStore = create<PortfolioState>()((set) => ({
  theme: initialTheme(),
  toggleTheme: () =>
    set((state) => {
      const theme: Theme = state.theme === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(THEME_KEY, theme)
      } catch {
        // Storage can be blocked (private windows); the choice then lasts for this visit only.
      }
      return { theme }
    }),
  lang: 'en',
  toggleLang: () => set((state) => ({ lang: state.lang === 'en' ? 'es' : 'en' })),
  mode: '2d',
  setMode: (mode) => set({ mode }),
  activeCamera: 'overview',
  setActiveCamera: (activeCamera) =>
    set((state) => ({ activeCamera, focusedProject: null, cameraRequest: state.cameraRequest + 1 })),
  focusedProject: null,
  focusProject: (index) =>
    set((state) => ({ activeCamera: 'projects', focusedProject: index, cameraRequest: state.cameraRequest + 1 })),
  cameraRequest: 0,
}))
