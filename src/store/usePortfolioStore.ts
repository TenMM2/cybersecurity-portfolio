import { create } from 'zustand'

export type Lang = 'en' | 'es'
export type Mode = '2d' | '3d'
export type Theme = 'light' | 'dark'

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
}))
