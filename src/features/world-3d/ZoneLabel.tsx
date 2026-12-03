import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'

/** Name plate that always faces the camera, drawn on a canvas so no font files are fetched. */
export function ZoneLabel({ text, color, y }: { text: string; color: string; y: number }) {
  const { texture, width } = useMemo(() => {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')!
    const font = '600 56px system-ui, "Segoe UI", sans-serif'
    context.font = font
    canvas.width = Math.ceil(context.measureText(text).width) + 110
    canvas.height = 104
    context.fillStyle = '#ffffff'
    context.beginPath()
    context.roundRect(2, 2, canvas.width - 4, 100, 50)
    context.fill()
    context.fillStyle = color
    context.beginPath()
    context.arc(46, 52, 15, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = '#0f172a'
    context.font = font
    context.textBaseline = 'middle'
    context.fillText(text, 76, 55)
    const map = new CanvasTexture(canvas)
    map.colorSpace = SRGBColorSpace
    map.anisotropy = 4
    return { texture: map, width: canvas.width / canvas.height }
  }, [text, color])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <sprite position={[0, y, 0]} scale={[width * 0.7, 0.7, 1]} raycast={() => null} renderOrder={10}>
      {/* drawn over the sculptures, which would otherwise hide it */}
      <spriteMaterial map={texture} toneMapped={false} fog={false} depthTest={false} />
    </sprite>
  )
}
