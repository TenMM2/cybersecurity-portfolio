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
  setActiveCamera: (activeCamera: CameraView) => void
}

export const usePortfolioStore = create<PortfolioState>()((set) => ({
  lang: 'en',
  toggleLang: () => set((state) => ({ lang: state.lang === 'en' ? 'es' : 'en' })),
  mode: '2d',
  setMode: (mode) => set({ mode }),
  activeCamera: 'overview',
  setActiveCamera: (activeCamera) => set({ activeCamera }),
}))
