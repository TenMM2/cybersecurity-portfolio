import { createContext, type RefObject } from 'react'

/**
 * DOM element that hosts the in-scene HTML panels. drei's default target changes once the
 * canvas connects its events, which recreates the panel's React root and can leave it empty.
 */
export const PanelLayerContext = createContext<RefObject<HTMLDivElement | null> | null>(null)
