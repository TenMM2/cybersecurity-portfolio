import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Color, Object3D, type InstancedMesh } from 'three'

export interface Placement {
  position: readonly [number, number, number]
  rotation?: readonly [number, number, number]
  /** Rotation order, for pieces that are first laid flat and then turned. */
  order?: 'XYZ' | 'YXZ'
  scale?: number | readonly [number, number, number]
  color?: string
}

/** Many copies of one mesh in a single draw call. Placed once; costs nothing per frame. */
export function StaticInstances({
  items,
  children,
  castShadow,
  receiveShadow,
}: {
  items: Placement[]
  children: ReactNode
  castShadow?: boolean
  receiveShadow?: boolean
}) {
  const mesh = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    const target = mesh.current
    if (!target) return
    const dummy = new Object3D()
    const color = new Color()
    items.forEach((item, index) => {
      dummy.position.set(...item.position)
      dummy.rotation.set(...(item.rotation ?? [0, 0, 0]), item.order ?? 'XYZ')
      if (typeof item.scale === 'object') dummy.scale.set(...item.scale)
      else dummy.scale.setScalar(item.scale ?? 1)
      dummy.updateMatrix()
      target.setMatrixAt(index, dummy.matrix)
      if (item.color) target.setColorAt(index, color.set(item.color))
    })
    target.instanceMatrix.needsUpdate = true
    if (target.instanceColor) target.instanceColor.needsUpdate = true
    target.computeBoundingSphere()
  }, [items])

  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, items.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      raycast={() => null}
    >
      {children}
    </instancedMesh>
  )
}
