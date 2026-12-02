import { create } from 'zustand'

export type Lang = 'en' | 'es'
export type Mode = '2d' | '3d'
export type CameraView = 'overview' | 'projects' | 'ai-pipeline' | 'contact'

interface PortfolioState {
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
