import * as T from '../three.module.min.js'

// The eye reflected behind the left wall looks along +X. In that view
// increasing room Z points right, opposite the UV direction of the mirror.
export function mirrorLens(lens, center, size, eye, projection) {
  const distance = eye.x - center.x
  if (distance <= 0.02) return false
  projection(lens, eye.z - center.z, eye.y - center.y + size / 2, distance, size, size, 16)
  lens.position.set(center.x - distance, eye.y, eye.z)
  lens.rotation.y = -Math.PI / 2
  lens.updateMatrixWorld()
  return true
}
export function wallMirror(room, space, phone, projection) {
  if (room.name !== 'Kawaii Kawaii') return
  const diameter = 0.616,
    resolution = phone ? 160 : 320
  const rt = new T.WebGLRenderTarget(resolution, resolution, { colorSpace: T.SRGBColorSpace })
  rt.texture.repeat.x = -1
  rt.texture.offset.x = 1
  const mirror = new T.Mesh(
    new T.CircleGeometry(diameter * 0.5, 40),
    new T.MeshBasicMaterial({ map: rt.texture, color: 0xe3ecf1 }),
  )
  mirror.position.set(-room.spec.width * 0.5 + 0.618, 1.747, -2.387)
  mirror.rotation.y = Math.PI / 2
  space.scene.add(mirror)
  const lens = new T.PerspectiveCamera(),
    frustum = new T.Frustum(),
    vp = new T.Matrix4()
  const last = new T.Vector3()
  let refresh = -Infinity
  function draw(renderer, camera, enabled) {
    mirror.visible = false
    if (!enabled) return
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    if (
      !frustum.intersectsObject(mirror) ||
      !mirrorLens(lens, mirror.position, diameter, camera.position, projection)
    )
      return
    const now = performance.now()
    if (now >= refresh || last.distanceToSquared(camera.position) > 0.0001) {
      const previous = renderer.getRenderTarget()
      const shadow = renderer.shadowMap.needsUpdate
      try {
        renderer.setRenderTarget(rt)
        renderer.render(space.scene, lens)
        refresh = now + (phone ? 166 : 83)
        last.copy(camera.position)
      } finally {
        renderer.setRenderTarget(previous)
        renderer.shadowMap.needsUpdate = shadow
      }
    }
    mirror.visible = true
  }
  function dispose() {
    space.scene.remove(mirror)
    mirror.geometry.dispose()
    mirror.material.dispose()
    rt.dispose()
  }
  return { draw, dispose }
}
