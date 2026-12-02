/** World units covered by one design pixel of an in-scene HTML panel. */
export const UNITS_PER_PIXEL = 0.0055

/**
 * Panels are rasterised at this multiple of their design size, so text stays sharp when the camera
 * moves close to them.
 */
export const RASTER_SCALE = 3

export type PanelSize = readonly [width: number, height: number]

export const PROJECT_PANEL: PanelSize = [380, 285]
export const HERO_PANEL: PanelSize = [780, 150]
export const WORKFLOW_PANEL: PanelSize = [420, 260]
export const CONTACT_PANEL: PanelSize = [360, 205]
