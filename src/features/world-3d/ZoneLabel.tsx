import { useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'

function draw(text: string, color: string) {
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
}

/**
 * Name plate that always faces the camera, drawn on a canvas so no font files are fetched. Both the
 * plain and the "visited" plates are drawn up front, so discovering a zone only swaps textures.
 */
export function ZoneLabel({ text, color, y, seen }: { text: string; color: string; y: number; seen: boolean }) {
  const plates = useMemo(() => [draw(text, color), draw(`${text} ✓`, color)], [text, color])
  const gl = useThree((state) => state.gl)

  useEffect(() => {
    for (const plate of plates) gl.initTexture(plate.texture)
    return () => {
      for (const plate of plates) plate.texture.dispose()
    }
  }, [plates, gl])

  const { texture, width } = plates[Number(seen)]

  return (
    <sprite position={[0, y, 0]} scale={[width * 0.7, 0.7, 1]} raycast={() => null} renderOrder={10}>
      {/* drawn over the sculptures, which would otherwise hide it */}
      <spriteMaterial map={texture} toneMapped={false} fog={false} depthTest={false} />
    </sprite>
  )
}
